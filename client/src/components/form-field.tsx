import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  id: string;
  label: string;
  register: any;
  error?: any;
  type?: string;
  placeholder?: string;
  className?: string;
}

export function CustomField({ 
  id, 
  label, 
  register, 
  error, 
  type = "text", 
  placeholder,
  className 
}: FormFieldProps) {
  const isTextarea = type === "textarea";
  
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className={error ? "text-destructive" : ""}>
        {label}
      </Label>
      
      {isTextarea ? (
        <Textarea
          id={id}
          placeholder={placeholder}
          className={cn(
            "resize-none min-h-[100px] transition-all duration-200",
            error ? "border-destructive focus-visible:ring-destructive/20" : "focus-visible:ring-primary/20"
          )}
          {...register(id)}
        />
      ) : (
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          className={cn(
            "transition-all duration-200",
            error ? "border-destructive focus-visible:ring-destructive/20" : "focus-visible:ring-primary/20"
          )}
          {...register(id, { valueAsNumber: type === "number" })}
        />
      )}
      
      {error && (
        <p className="text-xs font-medium text-destructive mt-1 animate-in slide-in-from-top-1">
          {error.message}
        </p>
      )}
    </div>
  );
}
