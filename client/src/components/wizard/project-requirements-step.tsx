import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { ProjectRequirements } from "@/types/wizard";

const projectRequirementsSchema = z.object({
  clientSectors: z.array(z.string()).min(1, "Please select at least one client sector"),
  budget: z.string().min(1, "Please select a budget range"),
  projectDescription: z.string().optional(),
});

interface ProjectRequirementsStepProps {
  data: Partial<ProjectRequirements>;
  onNext: () => void;
  onPrevious: () => void;
  onUpdate: (data: Partial<ProjectRequirements>) => void;
}

export function ProjectRequirementsStep({ data, onNext, onPrevious, onUpdate }: ProjectRequirementsStepProps) {
  const form = useForm<ProjectRequirements>({
    resolver: zodResolver(projectRequirementsSchema),
    defaultValues: {
      clientSectors: data.clientSectors || [],
      budget: data.budget || "",
      projectDescription: data.projectDescription || "",
    },
  });

  const onSubmit = (values: ProjectRequirements) => {
    onUpdate(values);
    onNext();
  };

  const clientSectors = [
    { value: "retail", label: "Retail", icon: "fa-shopping-cart" },
    { value: "tech", label: "Technology", icon: "fa-laptop-code" },
    { value: "finance", label: "Finance", icon: "fa-chart-line" },
    { value: "healthcare", label: "Healthcare", icon: "fa-heartbeat" },
    { value: "automotive", label: "Automotive", icon: "fa-car" },
    { value: "entertainment", label: "Entertainment", icon: "fa-film" },
  ];

  const budgetOptions = [
    { value: "under-10k", label: "Under $10K", description: "Small activations" },
    { value: "10k-50k", label: "$10K - $50K", description: "Medium events" },
    { value: "50k-100k", label: "$50K - $100K", description: "Large events" },
    { value: "over-100k", label: "$100K+", description: "Enterprise scale" },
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
            Project requirements
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            Let's understand your specific needs and project scope to provide the best recommendations.
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="clientSectors"
              render={() => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Which client sectors do you work with? (Select all that apply)
                  </FormLabel>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {clientSectors.map((sector) => (
                      <FormField
                        key={sector.value}
                        control={form.control}
                        name="clientSectors"
                        render={({ field }) => (
                          <FormItem key={sector.value}>
                            <FormControl>
                              <div className="relative">
                                <Checkbox
                                  checked={field.value?.includes(sector.value)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, sector.value])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== sector.value
                                          )
                                        );
                                  }}
                                  className="sr-only peer"
                                />
                                <Label className="flex flex-col items-center p-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-[var(--mazelab-primary)] peer-checked:border-[var(--mazelab-primary)] peer-checked:bg-[var(--mazelab-primary)]/5 transition-all cursor-pointer text-center">
                                  <i className={`fas ${sector.icon} text-[var(--mazelab-primary)] mb-2`}></i>
                                  <div className="text-sm font-medium text-gray-900 dark:text-white">{sector.label}</div>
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

            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
                    Typical project budget range *
                  </FormLabel>
                  <FormControl>
                    <RadioGroup
                      value={field.value}
                      onValueChange={field.onChange}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {budgetOptions.map((option) => (
                        <div key={option.value} className="relative">
                          <RadioGroupItem
                            value={option.value}
                            id={option.value}
                            className="sr-only peer"
                          />
                          <Label
                            htmlFor={option.value}
                            className="flex flex-col p-4 border-2 border-gray-200 dark:border-gray-600 rounded-lg hover:border-[var(--mazelab-primary)] peer-checked:border-[var(--mazelab-primary)] peer-checked:bg-[var(--mazelab-primary)]/5 transition-all cursor-pointer text-center"
                          >
                            <div className="font-medium text-gray-900 dark:text-white">{option.label}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-300">{option.description}</div>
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
              name="projectDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Tell us about your upcoming project
                  </FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Describe your vision, goals, target audience, and any specific requirements..."
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-[var(--mazelab-primary)] focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors resize-none"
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
