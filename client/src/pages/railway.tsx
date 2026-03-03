import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRailwaySchema, type InsertRailwayTicket } from "@shared/schema";
import { useCreateRailwayTicket } from "@/hooks/use-railway";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Train, Loader2 } from "lucide-react";

export default function RailwayForm() {
  const mutation = useCreateRailwayTicket();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertRailwayTicket>({
    resolver: zodResolver(insertRailwaySchema),
  });

  const onSubmit = (data: InsertRailwayTicket) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-emerald-50 text-emerald-600 rounded-xl mb-4">
          <Train className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Railway Ticket Booking</h1>
        <p className="text-muted-foreground mt-2">Book your train journey by providing passenger details.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomField id="passengerName" label="Passenger Name" register={register} error={errors.passengerName} />
          <CustomField id="age" label="Age" type="number" register={register} error={errors.age} />
          <CustomField id="gender" label="Gender" register={register} error={errors.gender} />
          <CustomField id="phone" label="Phone" register={register} error={errors.phone} />
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} className="col-span-1 md:col-span-2" />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Journey Details</h3>
          </div>

          <CustomField id="sourceStation" label="Source Station" register={register} error={errors.sourceStation} placeholder="New York (NYP)" />
          <CustomField id="destinationStation" label="Destination Station" register={register} error={errors.destinationStation} placeholder="Boston (BOS)" />
          <CustomField id="travelDate" label="Travel Date" type="date" register={register} error={errors.travelDate} />
          <CustomField id="trainName" label="Train Name/Number" register={register} error={errors.trainName} placeholder="Acela Express 2150" />
          
          <CustomField id="classType" label="Class Type" register={register} error={errors.classType} placeholder="First Class / Business" />
          <CustomField id="seatPreference" label="Seat Preference" register={register} error={errors.seatPreference} placeholder="Window / Aisle" />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Verification & Preferences</h3>
          </div>

          <CustomField id="idProofType" label="ID Proof Type" register={register} error={errors.idProofType} placeholder="Passport / Driver's License" />
          <CustomField id="idProofNumber" label="ID Proof Number" register={register} error={errors.idProofNumber} />
          <CustomField id="passengerCount" label="Passenger Count" type="number" register={register} error={errors.passengerCount} />
          <CustomField id="mealPreference" label="Meal Preference" register={register} error={errors.mealPreference} placeholder="Vegetarian / Non-Veg / None" />

          <div className="col-span-1 md:col-span-2 mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Complete Booking
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
