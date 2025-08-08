import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CompanyProfile } from "@/types/wizard";

const companyProfileSchema = z.object({
  businessFocus: z.string().min(1, "Please select your business focus"),
  companySize: z.string().min(1, "Please select company size"),
  industry: z.string().optional(),
  website: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
});

interface CompanyProfileStepProps {
  data: Partial<CompanyProfile>;
  onNext: () => void;
  onPrevious: () => void;
  onUpdate: (data: Partial<CompanyProfile>) => void;
}

export function CompanyProfileStep({ data, onNext, onPrevious, onUpdate }: CompanyProfileStepProps) {
  const form = useForm<CompanyProfile>({
    resolver: zodResolver(companyProfileSchema),
    defaultValues: {
      businessFocus: data.businessFocus || "",
      companySize: data.companySize || "",
      industry: data.industry || "",
      website: data.website || "",
    },
  });

  const onSubmit = (values: CompanyProfile) => {
    onUpdate(values);
    onNext();
  };

  const businessFocusOptions = [
    { value: "events", label: "Event Planning", icon: "fa-calendar-alt" },
    { value: "marketing", label: "Marketing Agency", icon: "fa-bullhorn" },
    { value: "corporate", label: "Corporate", icon: "fa-building" },
    { value: "other", label: "Other", icon: "fa-ellipsis-h" },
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
            Tell us about your company
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Understanding your business helps us recommend the most suitable technology solutions.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="businessFocus"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    What's your company's primary focus? *
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {businessFocusOptions.map((option) => (
                        <div key={option.value} className="relative">
                          <RadioGroupItem
                            value={option.value}
                            id={option.value}
                            className="sr-only peer"
                          />
                          <Label
                            htmlFor={option.value}
                            className="flex items-center p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-[var(--mazelab-primary)] peer-checked:border-[var(--mazelab-primary)] peer-checked:bg-[var(--mazelab-primary)]/5 transition-all cursor-pointer"
                          >
                            <i className={`fas ${option.icon} text-[var(--mazelab-primary)] mr-3`}></i>
                            <span className="font-medium text-gray-900 dark:text-white">{option.label}</span>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="companySize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Company Size *
                  </FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[var(--mazelab-primary)] focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors">
                        <SelectValue placeholder="Select company size" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="startup">Startup (1-10 employees)</SelectItem>
                      <SelectItem value="small">Small (11-50 employees)</SelectItem>
                      <SelectItem value="medium">Medium (51-200 employees)</SelectItem>
                      <SelectItem value="large">Large (201-1000 employees)</SelectItem>
                      <SelectItem value="enterprise">Enterprise (1000+ employees)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="industry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Industry
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="e.g., Technology, Healthcare, Finance"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[var(--mazelab-primary)] focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Company Website
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="url"
                      placeholder="https://www.yourcompany.com"
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[var(--mazelab-primary)] focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors"
                      {...field} 
                    />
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
                Continue
                <i className="fas fa-arrow-right ml-2"></i>
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </motion.div>
  );
}
