import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes";
import type { InsertDoctorAppointment, DoctorAppointment } from "@shared/schema";
import { playSuccessVoice } from "@/lib/voice";
import { useToast } from "@/hooks/use-toast";

export function useDoctorAppointments() {
  return useQuery({
    queryKey: [api.doctor.list.path],
    queryFn: async () => {
      const res = await fetch(api.doctor.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch doctor appointments");
      return api.doctor.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDoctorAppointment() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (data: InsertDoctorAppointment) => {
      const res = await fetch(api.doctor.create.path, {
        method: api.doctor.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || "Failed to create appointment");
      }
      return api.doctor.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.doctor.list.path] });
      toast({
        title: "Success",
        description: "Doctor appointment booked successfully.",
      });
      playSuccessVoice("Your doctor appointment has been booked successfully.");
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

export function useDeleteDoctorAppointment() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(api.doctor.delete.path.replace(":id", id), {
        method: api.doctor.delete.method,
        credentials: "include",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to delete appointment");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.doctor.list.path] });
      toast({
        title: "Success",
        description: "Appointment deleted successfully.",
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
