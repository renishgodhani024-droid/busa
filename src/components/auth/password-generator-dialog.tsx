"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, RefreshCw, Wand2 } from "lucide-react";
import { generateStrongPassword } from "@/ai/flows/generate-strong-password";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

const generatorSchema = z.object({
  length: z.number().min(8).max(64),
  includeNumbers: z.boolean(),
  includeSymbols: z.boolean(),
});

type PasswordGeneratorDialogProps = {
  onPasswordGenerated: (password: string) => void;
};

export function PasswordGeneratorDialog({ onPasswordGenerated }: PasswordGeneratorDialogProps) {
  const { toast } = useToast();
  const [generatedPassword, setGeneratedPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<z.infer<typeof generatorSchema>>({
    resolver: zodResolver(generatorSchema),
    defaultValues: {
      length: 16,
      includeNumbers: true,
      includeSymbols: true,
    },
  });

  async function onSubmit(values: z.infer<typeof generatorSchema>) {
    setIsLoading(true);
    setGeneratedPassword("");
    try {
      const result = await generateStrongPassword(values);
      setGeneratedPassword(result.password);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: "Could not generate a password. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedPassword);
    toast({ title: "Password copied to clipboard!" });
  };
  
  const handleUsePassword = () => {
    onPasswordGenerated(generatedPassword);
    setIsOpen(false);
    toast({ title: "Password applied to the form field." });
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" type="button">
          <Wand2 className="mr-2 h-4 w-4" />
          Generate
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="font-headline">Strong Password Generator</DialogTitle>
          <DialogDescription>
            Create a secure, random password with AI.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-4">
              {generatedPassword && (
                <div className="space-y-2">
                  <Label>Generated Password</Label>
                  <div className="relative">
                    <Input readOnly value={generatedPassword} className="pr-10 font-mono" />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full"
                      onClick={handleCopy}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}
            </div>

            <FormField
              control={form.control}
              name="length"
              render={({ field }) => (
                <FormItem>
                  <div className="mb-2 flex items-center justify-between">
                    <FormLabel>Password Length</FormLabel>
                    <span className="text-sm font-medium">{field.value}</span>
                  </div>
                  <FormControl>
                    <Slider
                      min={8}
                      max={64}
                      step={1}
                      value={[field.value]}
                      onValueChange={(vals) => field.onChange(vals[0])}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="includeNumbers"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel>Numbers</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="includeSymbols"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between rounded-lg border p-3">
                    <FormLabel>Symbols</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            
            <DialogFooter className="grid grid-cols-2 gap-2 sm:grid-cols-none sm:flex">
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Generate Password
                </Button>
                {generatedPassword && (
                    <Button type="button" variant="secondary" onClick={handleUsePassword} className="w-full">
                        Use Password
                    </Button>
                )}
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
