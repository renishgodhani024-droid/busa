"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { alumniRegistrationSchema } from "@/lib/schemas";
import { summarizeSkills } from "@/ai/flows/summarize-skills-for-alumni";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
    RadioGroup,
    RadioGroupItem
} from "@/components/ui/radio-group";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { PasswordInput } from "./password-input";
import { PasswordGeneratorDialog } from "./password-generator-dialog";
import { CalendarIcon, Wand2 } from "lucide-react";
import { format } from "date-fns";
import { Textarea } from "../ui/textarea";
import { useState } from "react";

export function AlumniRegisterForm() {
  const { toast } = useToast();
  const [isSummarizing, setIsSummarizing] = useState(false);
  const form = useForm<z.infer<typeof alumniRegistrationSchema>>({
    resolver: zodResolver(alumniRegistrationSchema),
    defaultValues: {
      userId: "",
      name: "",
      email: "",
      password: "",
      phone: "",
      collegeName: "CampusConnect University",
    },
  });

  async function handleSummarizeSkills() {
    const skillsDescription = form.getValues("skills");
    if (!skillsDescription || skillsDescription.trim().length < 10) {
      toast({
        variant: "destructive",
        title: "Not enough text",
        description: "Please provide a more detailed description of your skills to summarize.",
      });
      return;
    }
    
    setIsSummarizing(true);
    try {
      const result = await summarizeSkills({ description: skillsDescription });
      form.setValue("skills", result.summary, { shouldValidate: true });
      toast({
        title: "Skills Summarized!",
        description: "Your skills description has been updated by AI.",
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Summarization Failed",
        description: "Could not summarize skills. Please try again.",
      });
    } finally {
      setIsSummarizing(false);
    }
  }

  function onSubmit(data: z.infer<typeof alumniRegistrationSchema>) {
    toast({
      title: "Registration Submitted",
      description: "This is a demo. No account has been created.",
    });
    console.log(data);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-2">
          {/* Basic Info */}
          <FormField name="userId" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>User ID</FormLabel><FormControl><Input placeholder="e.g., jane.doe99" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="name" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input placeholder="Jane Doe" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="email" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Email Address</FormLabel><FormControl><Input placeholder="jane.doe@example.com" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="phone" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input placeholder="+1 234 567 890" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
           <FormField name="password" control={form.control} render={({ field }) => (
            <FormItem className="md:col-span-2"><FormLabel>Password</FormLabel><div className="flex items-center gap-2">
            <FormControl className="flex-1"><PasswordInput placeholder="Create a strong password" {...field} /></FormControl>
            <PasswordGeneratorDialog onPasswordGenerated={(p) => form.setValue("password", p, { shouldValidate: true })} />
            </div><FormMessage /></FormItem>
          )} />
          <FormField name="gender" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Gender</FormLabel><Select onValueChange={field.onChange} defaultValue={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select gender" /></SelectTrigger></FormControl><SelectContent><SelectItem value="male">Male</SelectItem><SelectItem value="female">Female</SelectItem><SelectItem value="other">Other</SelectItem></SelectContent></Select><FormMessage /></FormItem>
          )} />
          <FormField name="dob" control={form.control} render={({ field }) => (
            <FormItem className="flex flex-col"><FormLabel>Date of Birth</FormLabel><Popover><PopoverTrigger asChild><FormControl><Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !field.value && "text-muted-foreground")}><CalendarIcon className="mr-2 h-4 w-4" />{field.value ? format(field.value, "PPP") : <span>Pick a date</span>}</Button></FormControl></PopoverTrigger><PopoverContent className="w-auto p-0"><Calendar mode="single" selected={field.value} onSelect={field.onChange} disabled={(date) => date > new Date() || date < new Date("1900-01-01")} initialFocus /></PopoverContent></Popover><FormMessage /></FormItem>
          )} />
          
          {/* Academic & Professional Info */}
          <FormField name="graduationYear" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Graduation Year</FormLabel><FormControl><Input placeholder="e.g., 2020" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="degree" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Degree Completed</FormLabel><FormControl><Input placeholder="B.Tech in Computer Science" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="position" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Present Position</FormLabel><FormControl><Input placeholder="Senior Software Engineer" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="company" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input placeholder="Tech Corp" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="location" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Working Location</FormLabel><FormControl><Input placeholder="City, Country" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="salary" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Approximate Salary (USD, Annual)</FormLabel><FormControl><Input placeholder="e.g., 100,000" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="experience" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Experience (in years)</FormLabel><FormControl><Input placeholder="e.g., 5" {...field} /></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="collegeName" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>College Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
          )} />
            
          <FormField name="skills" control={form.control} render={({ field }) => (
            <FormItem className="md:col-span-2"><div className="flex items-center justify-between"><FormLabel>Skills</FormLabel><Button type="button" size="sm" variant="outline" onClick={handleSummarizeSkills} disabled={isSummarizing}>{isSummarizing ? 'Summarizing...' : <><Wand2 className="mr-2 h-3 w-3" />Summarize with AI</>}</Button></div><FormControl><Textarea placeholder="Describe your technical and soft skills, projects, and achievements." className="min-h-[100px]" {...field} /></FormControl><FormDescription>Provide a detailed summary and let AI help you shorten it.</FormDescription><FormMessage /></FormItem>
          )} />

          <FormField name="mentorship" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Mentorship Availability</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="yes" /></FormControl><FormLabel className="font-normal">Yes, I'm available</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="no" /></FormControl><FormLabel className="font-normal">No, not at this time</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
          )} />
          <FormField name="pursuingDegree" control={form.control} render={({ field }) => (
            <FormItem><FormLabel>Currently pursuing any Degree?</FormLabel><FormControl><RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4 pt-2"><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="yes" /></FormControl><FormLabel className="font-normal">Yes</FormLabel></FormItem><FormItem className="flex items-center space-x-3 space-y-0"><FormControl><RadioGroupItem value="no" /></FormControl><FormLabel className="font-normal">No</FormLabel></FormItem></RadioGroup></FormControl><FormMessage /></FormItem>
          )} />
        </div>
        
        <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
          Create Alumni Account
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/" className="font-medium text-primary hover:underline">Sign in</Link>
        </div>
      </form>
    </Form>
  );
}
