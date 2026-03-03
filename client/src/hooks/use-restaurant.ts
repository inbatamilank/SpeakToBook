import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertRestaurantReservation, RestaurantReservation } from "@shared/schema";
import { playSuccessVoice } from "@/lib/voice";
import { useToast } from "@/hooks/use-toast";

export function useRestaurantReservations() {
  return useQuery({
    queryKey: [api.restaurant.list.path],
    queryFn: async () => {
      const res = await fetch(api.restaurant.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch restaurant reservations");
      return api.restaurant.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateRestaurantReservation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertRestaurantReservation) => {
      const res = await fetch(api.restaurant.create.path, {
        method: api.restaurant.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to reserve table");
      }
      return api.restaurant.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.restaurant.list.path] });
      toast({
        title: "Success",
        description: "Restaurant table reservation confirmed.",
      });
      playSuccessVoice("Your restaurant table reservation has been confirmed.");
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}

export function useDeleteRestaurantReservation() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(api.restaurant.delete.path.replace(":id", id), {
        method: api.restaurant.delete.method,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete reservation");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.restaurant.list.path] });
      toast({
        title: "Success",
        description: "Reservation deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  });
}
