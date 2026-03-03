import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertContactSchema, type InsertContactMessage } from "@shared/schema";
import { useCreateContactMessage } from "@/hooks/use-contact";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { MessageSquare, Loader2 } from "lucide-react";

export default function ContactForm() {
  const mutation = useCreateContactMessage();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactSchema),
  });

  const onSubmit = (data: InsertContactMessage) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center">
        <div className="inline-flex items-center justify-center p-3 bg-rose-50 text-rose-600 rounded-xl mb-4">
          <MessageSquare className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Contact Us</h1>
        <p className="text-muted-foreground mt-2">Send us a message and our team will get back to you.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CustomField id="name" label="Full Name" register={register} error={errors.name} />
            <CustomField id="phone" label="Phone Number" register={register} error={errors.phone} />
          </div>
          
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} />
          <CustomField id="subject" label="Subject" register={register} error={errors.subject} />
          <CustomField id="message" label="Your Message" type="textarea" register={register} error={errors.message} />

          <div className="mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl bg-rose-600 hover:bg-rose-700 text-white" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Send Message
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
