import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertDoctorSchema, type InsertDoctorAppointment } from "@shared/schema";
import { useCreateDoctorAppointment } from "@/hooks/use-doctor";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Stethoscope, Loader2 } from "lucide-react";

export default function DoctorForm() {
  const mutation = useCreateDoctorAppointment();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertDoctorAppointment>({
    resolver: zodResolver(insertDoctorSchema),
  });

  const onSubmit = (data: InsertDoctorAppointment) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-blue-50 text-blue-600 rounded-xl mb-4">
          <Stethoscope className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Doctor Appointment System</h1>
        <p className="text-muted-foreground mt-2">Please fill in the patient details to schedule a visit.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomField id="patientName" label="Patient Name" register={register} error={errors.patientName} placeholder="John Doe" />
          <CustomField id="age" label="Age" type="number" register={register} error={errors.age} placeholder="35" />
          <CustomField id="gender" label="Gender" register={register} error={errors.gender} placeholder="Male/Female/Other" />
          <CustomField id="phone" label="Phone Number" register={register} error={errors.phone} placeholder="+1 234 567 890" />
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} placeholder="john@example.com" />
          <CustomField id="address" label="Home Address" register={register} error={errors.address} placeholder="123 Main St, City" />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Appointment Details</h3>
          </div>

          <CustomField id="doctorName" label="Doctor Name" register={register} error={errors.doctorName} placeholder="Dr. Smith" />
          <CustomField id="department" label="Department" register={register} error={errors.department} placeholder="Cardiology" />
          <CustomField id="appointmentDate" label="Appointment Date" type="date" register={register} error={errors.appointmentDate} />
          <CustomField id="appointmentTime" label="Appointment Time" type="time" register={register} error={errors.appointmentTime} />
          
          <CustomField id="symptoms" label="Symptoms" type="textarea" register={register} error={errors.symptoms} className="col-span-1 md:col-span-2" placeholder="Please describe your symptoms briefly..." />
          
          <CustomField id="emergencyContactName" label="Emergency Contact Name" register={register} error={errors.emergencyContactName} placeholder="Jane Doe" />
          <CustomField id="emergencyContactNumber" label="Emergency Contact Number" register={register} error={errors.emergencyContactNumber} placeholder="+1 987 654 321" />
          <CustomField id="insuranceProvider" label="Insurance Provider" register={register} error={errors.insuranceProvider} placeholder="Blue Cross / None" className="col-span-1 md:col-span-2" />

          <div className="col-span-1 md:col-span-2 mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Confirm Appointment
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
