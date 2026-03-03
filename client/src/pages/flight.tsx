import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertFlightSchema, type InsertFlightBooking } from "@shared/schema";
import { useCreateFlightBooking } from "@/hooks/use-flight";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { Plane, Loader2 } from "lucide-react";

export default function FlightForm() {
  const mutation = useCreateFlightBooking();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertFlightBooking>({
    resolver: zodResolver(insertFlightSchema),
  });

  const onSubmit = (data: InsertFlightBooking) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-sky-50 text-sky-600 rounded-xl mb-4">
          <Plane className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Flight Booking System</h1>
        <p className="text-muted-foreground mt-2">Book international and domestic flight tickets.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomField id="passengerName" label="Passenger Name (As per Passport)" register={register} error={errors.passengerName} />
          <CustomField id="passportNumber" label="Passport Number" register={register} error={errors.passportNumber} />
          <CustomField id="phone" label="Phone" register={register} error={errors.phone} />
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Itinerary</h3>
          </div>

          <CustomField id="departureCity" label="Departure City / Airport" register={register} error={errors.departureCity} placeholder="JFK - New York" />
          <CustomField id="arrivalCity" label="Arrival City / Airport" register={register} error={errors.arrivalCity} placeholder="LHR - London" />
          <CustomField id="departureDate" label="Departure Date" type="date" register={register} error={errors.departureDate} />
          <CustomField id="returnDate" label="Return Date" type="date" register={register} error={errors.returnDate} />
          
          <CustomField id="airline" label="Preferred Airline" register={register} error={errors.airline} />
          <CustomField id="seatType" label="Seat Class" register={register} error={errors.seatType} placeholder="Economy / Business / First" />
          <CustomField id="baggageWeight" label="Baggage Weight Allowance" register={register} error={errors.baggageWeight} placeholder="23kg / 30kg" />
          <CustomField id="mealPreference" label="Meal Preference" register={register} error={errors.mealPreference} placeholder="Standard / Vegan" />

          <div className="col-span-1 md:col-span-2 mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Confirm Flight
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
