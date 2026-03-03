import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRestaurantSchema, type InsertRestaurantReservation } from "@shared/schema";
import { useCreateRestaurantReservation } from "@/hooks/use-restaurant";
import { CustomField } from "@/components/form-field";
import { Button } from "@/components/ui/button";
import { UtensilsCrossed, Loader2 } from "lucide-react";

export default function RestaurantForm() {
  const mutation = useCreateRestaurantReservation();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<InsertRestaurantReservation>({
    resolver: zodResolver(insertRestaurantSchema),
  });

  const onSubmit = (data: InsertRestaurantReservation) => {
    mutation.mutate(data, {
      onSuccess: () => reset()
    });
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <div className="inline-flex items-center justify-center p-3 bg-orange-50 text-orange-600 rounded-xl mb-4">
          <UtensilsCrossed className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold">Dining Reservation System</h1>
        <p className="text-muted-foreground mt-2">Book a table for your perfect dining experience.</p>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CustomField id="customerName" label="Customer Name" register={register} error={errors.customerName} />
          <CustomField id="numberOfGuests" label="Number of Guests" type="number" register={register} error={errors.numberOfGuests} placeholder="2" />
          <CustomField id="phone" label="Phone" register={register} error={errors.phone} />
          <CustomField id="email" label="Email Address" type="email" register={register} error={errors.email} />
          
          <div className="col-span-1 md:col-span-2 border-t border-border/50 my-2 pt-6">
            <h3 className="text-lg font-semibold mb-4">Time & Preferences</h3>
          </div>

          <CustomField id="reservationDate" label="Reservation Date" type="date" register={register} error={errors.reservationDate} />
          <CustomField id="reservationTime" label="Reservation Time" type="time" register={register} error={errors.reservationTime} />
          <CustomField id="seatingPreference" label="Seating Preference" register={register} error={errors.seatingPreference} placeholder="Indoor / Outdoor / Bar" className="col-span-1 md:col-span-2" />
          
          <CustomField id="specialRequest" label="Special Requests / Allergies" type="textarea" register={register} error={errors.specialRequest} className="col-span-1 md:col-span-2" placeholder="Birthday celebration, nut allergy, etc." />

          <div className="col-span-1 md:col-span-2 mt-4">
            <Button type="submit" size="lg" className="w-full text-base h-14 rounded-xl bg-orange-600 hover:bg-orange-700 text-white" disabled={mutation.isPending}>
              {mutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
              Confirm Table
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
