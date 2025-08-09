"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  generateBeauticianTip,
  type BeauticianTipInput,
  type BeauticianTipOutput,
} from "@/ai/flows/generate-beautician-tip";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Wand2 } from "lucide-react";

const formSchema = z.object({
  skinType: z.string().min(1, "Please select your skin type."),
  beautyGoal: z.string().min(1, "Please select your beauty goal."),
  ageRange: z.string().min(1, "Please select your age range."),
});

const skinTypes = ["Oily", "Dry", "Combination", "Sensitive", "Normal"];
const beautyGoals = [
  "Anti-aging",
  "Acne Treatment",
  "Hydration",
  "Brightening",
  "Redness Reduction",
];
const ageRanges = ["18-25", "26-35", "36-45", "46+"];

export default function AiProTips() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<BeauticianTipOutput | null>(null);

  const form = useForm<BeauticianTipInput>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skinType: "",
      beautyGoal: "",
      ageRange: "",
    },
  });

  async function onSubmit(values: BeauticianTipInput) {
    setLoading(true);
    setResult(null);
    try {
      const tip = await generateBeauticianTip(values);
      setResult(tip);
    } catch (error) {
      console.error("Failed to generate tip:", error);
      // Optionally, set an error state to show in the UI
    }
    setLoading(false);
  }

  return (
    <section id="ai-pro-tips" className="container py-16 md:py-24">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
          Get Your Personalized Pro Tip
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Select your details below and let our AI provide a custom beauty tip
          just for you.
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Wand2 className="h-6 w-6 text-primary" />
              AI Beautician
            </CardTitle>
            <CardDescription>
              Fill out the form to receive an instant, AI-powered tip.
            </CardDescription>
          </CardHeader>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardContent className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <FormField
                  control={form.control}
                  name="skinType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Skin Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select skin type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {skinTypes.map((type) => (
                            <SelectItem key={type} value={type}>
                              {type}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="beautyGoal"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Beauty Goal</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a goal" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {beautyGoals.map((goal) => (
                            <SelectItem key={goal} value={goal}>
                              {goal}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="ageRange"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Age Range</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select age range" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {ageRanges.map((range) => (
                            <SelectItem key={range} value={range}>
                              {range}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </CardContent>
              <CardFooter className="flex-col items-stretch gap-4">
                <Button type="submit" disabled={loading} size="lg">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Tip...
                    </>
                  ) : (
                    "Generate My Tip"
                  )}
                </Button>
                {(loading || result) && (
                  <Card className="mt-4 bg-secondary">
                    <CardContent className="p-6">
                      {loading && (
                        <div className="flex items-center gap-4 text-muted-foreground">
                          <Loader2 className="h-6 w-6 animate-spin text-primary" />
                          <p>Our AI is crafting your personalized tip...</p>
                        </div>
                      )}
                      {result && (
                        <div>
                          <h3 className="mb-2 font-headline text-lg font-semibold">Your Pro Tip:</h3>
                          <p className="text-foreground">{result.tip}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
