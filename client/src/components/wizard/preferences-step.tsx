import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Preferences } from "@/types/wizard";

const preferencesSchema = z.object({
  painPoints: z.array(z.string()).min(1, "Please select at least one pain point"),
  priorities: z.record(z.string()),
  contactPreference: z.string().min(1, "Please select your contact preference"),
});

interface PreferencesStepProps {
  data: Partial<Preferences>;
  onNext: () => void;
  onPrevious: () => void;
  onUpdate: (data: Partial<Preferences>) => void;
}

export function PreferencesStep({ data, onNext, onPrevious, onUpdate }: PreferencesStepProps) {
  const form = useForm<Preferences>({
    resolver: zodResolver(preferencesSchema),
    defaultValues: {
      painPoints: data.painPoints || [],
      priorities: data.priorities || {},
      contactPreference: data.contactPreference || "",
    },
  });

  const onSubmit = (values: Preferences) => {
    onUpdate(values);
    onNext();
  };

  const painPointOptions = [
    { value: "budget-constraints", label: "Budget constraints limiting technology options" },
    { value: "technical-complexity", label: "Technical complexity and setup time" },
    { value: "vendor-reliability", label: "Finding reliable technology vendors" },
    { value: "audience-engagement", label: "Creating meaningful audience engagement" },
    { value: "roi-measurement", label: "Measuring ROI and event impact" },
  ];

  const priorityOptions = [
    { key: "innovation", label: "Innovative technology that wows attendees" },
    { key: "cost", label: "Cost-effective solutions within budget" },
    { key: "reliability", label: "Reliable, tested technology with support" },
    { key: "simplicity", label: "Easy setup and minimal technical complexity" },
  ];

  const contactPreferenceOptions = [
    { value: "email", label: "Email summary with detailed recommendations" },
    { value: "call", label: "Phone consultation to discuss options" },
    { value: "both", label: "Both - email first, then follow-up call" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
    >
      <div className="p-8 sm:p-12">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 dark:text-white mb-3">
            Your preferences
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Help us understand your priorities and any challenges you're facing.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="painPoints"
              render={() => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    What are your biggest pain points? (Select all that apply)
                  </FormLabel>
                  <div className="space-y-3">
                    {painPointOptions.map((point) => (
                      <FormField
                        key={point.value}
                        control={form.control}
                        name="painPoints"
                        render={({ field }) => (
                          <FormItem key={point.value}>
                            <FormControl>
                              <div className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-[var(--mazelab-primary)] transition-all">
                                <Checkbox
                                  checked={field.value?.includes(point.value)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, point.value])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== point.value
                                          )
                                        );
                                  }}
                                  className="w-4 h-4 text-[var(--mazelab-primary)] border-gray-300 rounded focus:ring-[var(--mazelab-primary)]"
                                />
                                <Label className="ml-3 text-gray-900 dark:text-white cursor-pointer">
                                  {point.label}
                                </Label>
                              </div>
                            </FormControl>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
              <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                What's most important to you? (Rank your top 3)
              </FormLabel>
              <div className="space-y-3">
                {priorityOptions.map((priority) => (
                  <div key={priority.key} className="flex items-center justify-between p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg">
                    <span className="text-gray-900 dark:text-white">{priority.label}</span>
                    <FormField
                      control={form.control}
                      name={`priorities.${priority.key}` as any}
                      render={({ field }) => (
                        <FormItem>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger className="w-20 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded focus:ring-[var(--mazelab-primary)] focus:border-[var(--mazelab-primary)] dark:bg-gray-700 dark:text-white">
                                <SelectValue placeholder="Rank" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="">Rank</SelectItem>
                              <SelectItem value="1">1st</SelectItem>
                              <SelectItem value="2">2nd</SelectItem>
                              <SelectItem value="3">3rd</SelectItem>
                            </SelectContent>
                          </Select>
                        </FormItem>
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>

            <FormField
              control={form.control}
              name="contactPreference"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    How would you prefer to receive recommendations?
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="space-y-3"
                    >
                      {contactPreferenceOptions.map((option) => (
                        <div key={option.value} className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-[var(--mazelab-primary)] transition-all">
                          <RadioGroupItem
                            value={option.value}
                            id={option.value}
                            className="w-4 h-4 text-[var(--mazelab-primary)] border-gray-300 focus:ring-[var(--mazelab-primary)]"
                          />
                          <Label
                            htmlFor={option.value}
                            className="ml-3 text-gray-900 dark:text-white cursor-pointer"
                          >
                            {option.label}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button 
                type="button"
                variant="ghost"
                onClick={onPrevious}
                className="px-6 py-3 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white font-medium transition-colors"
              >
                <i className="fas fa-arrow-left mr-2"></i>
                Back
              </Button>
              <Button 
                type="submit"
                className="bg-[var(--mazelab-primary)] hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Complete Assessment
                <i className="fas fa-check ml-2"></i>
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </motion.div>
  );
}
