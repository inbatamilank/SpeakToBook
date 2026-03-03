import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useDoctorAppointments, useDeleteDoctorAppointment } from "@/hooks/use-doctor";
import { useRailwayTickets, useDeleteRailwayTicket } from "@/hooks/use-railway";
import { useFlightBookings, useDeleteFlightBooking } from "@/hooks/use-flight";
import { useHotelBookings, useDeleteHotelBooking } from "@/hooks/use-hotel";
import { useRestaurantReservations, useDeleteRestaurantReservation } from "@/hooks/use-restaurant";
import { useContactMessages, useDeleteContactMessage } from "@/hooks/use-contact";
import { LayoutDashboard, Loader2, Trash2 } from "lucide-react";
import { useState } from "react";

export default function AdminDashboard() {
  const { data: doctors, isLoading: l1 } = useDoctorAppointments();
  const { data: railways, isLoading: l2 } = useRailwayTickets();
  const { data: flights, isLoading: l3 } = useFlightBookings();
  const { data: hotels, isLoading: l4 } = useHotelBookings();
  const { data: restaurants, isLoading: l5 } = useRestaurantReservations();
  const { data: contacts, isLoading: l6 } = useContactMessages();

  const deleteDoctorMutation = useDeleteDoctorAppointment();
  const deleteRailwayMutation = useDeleteRailwayTicket();
  const deleteFlightMutation = useDeleteFlightBooking();
  const deleteHotelMutation = useDeleteHotelBooking();
  const deleteRestaurantMutation = useDeleteRestaurantReservation();
  const deleteContactMutation = useDeleteContactMessage();

  const [deleteDialog, setDeleteDialog] = useState<{
    isOpen: boolean;
    type: string;
    id: string;
  }>({ isOpen: false, type: "", id: "" });

  const isLoading = l1 || l2 || l3 || l4 || l5 || l6;

  const handleDelete = async () => {
    const { type, id } = deleteDialog;
    try {
      switch (type) {
        case "doctor":
          await deleteDoctorMutation.mutateAsync(id);
          break;
        case "railway":
          await deleteRailwayMutation.mutateAsync(id);
          break;
        case "flight":
          await deleteFlightMutation.mutateAsync(id);
          break;
        case "hotel":
          await deleteHotelMutation.mutateAsync(id);
          break;
        case "restaurant":
          await deleteRestaurantMutation.mutateAsync(id);
          break;
        case "contact":
          await deleteContactMutation.mutateAsync(id);
          break;
      }
      setDeleteDialog({ isOpen: false, type: "", id: "" });
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3 border-b border-border/50 pb-6">
        <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
          <LayoutDashboard className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage and review all system submissions</p>
        </div>
      </div>

      <Tabs defaultValue="doctor" className="w-full">
        <TabsList className="grid grid-cols-3 md:grid-cols-6 h-auto p-1 bg-muted/50 rounded-xl gap-1">
          <TabsTrigger value="doctor" className="rounded-lg py-2.5">Doctor</TabsTrigger>
          <TabsTrigger value="railway" className="rounded-lg py-2.5">Railway</TabsTrigger>
          <TabsTrigger value="flight" className="rounded-lg py-2.5">Flight</TabsTrigger>
          <TabsTrigger value="hotel" className="rounded-lg py-2.5">Hotel</TabsTrigger>
          <TabsTrigger value="restaurant" className="rounded-lg py-2.5">Restaurant</TabsTrigger>
          <TabsTrigger value="contact" className="rounded-lg py-2.5">Contact</TabsTrigger>
        </TabsList>

        <div className="mt-8 bg-card border border-border/50 rounded-2xl shadow-sm overflow-hidden">
          <TabsContent value="doctor" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Patient</TableHead>
                  <TableHead>Doctor</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {doctors?.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : doctors?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.patientName}</TableCell>
                    <TableCell>{row.doctorName}</TableCell>
                    <TableCell>{row.appointmentDate}</TableCell>
                    <TableCell>{row.appointmentTime}</TableCell>
                    <TableCell>{row.phone}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "doctor", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="railway" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Passenger</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Train</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Class</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {railways?.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : railways?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.passengerName}</TableCell>
                    <TableCell>{row.sourceStation} → {row.destinationStation}</TableCell>
                    <TableCell>{row.trainName}</TableCell>
                    <TableCell>{row.travelDate}</TableCell>
                    <TableCell>{row.classType}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "railway", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="flight" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Passenger</TableHead>
                  <TableHead>Route</TableHead>
                  <TableHead>Airline</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Passport</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {flights?.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : flights?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.passengerName}</TableCell>
                    <TableCell>{row.departureCity} → {row.arrivalCity}</TableCell>
                    <TableCell>{row.airline}</TableCell>
                    <TableCell>{row.departureDate}</TableCell>
                    <TableCell>{row.passportNumber}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "flight", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="hotel" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Guest</TableHead>
                  <TableHead>Check In</TableHead>
                  <TableHead>Check Out</TableHead>
                  <TableHead>Room Type</TableHead>
                  <TableHead>Guests</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {hotels?.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : hotels?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.guestName}</TableCell>
                    <TableCell>{row.checkinDate}</TableCell>
                    <TableCell>{row.checkoutDate}</TableCell>
                    <TableCell>{row.roomType}</TableCell>
                    <TableCell>{row.numberOfGuests}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "hotel", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="restaurant" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Guests</TableHead>
                  <TableHead>Seating</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {restaurants?.length === 0 ? (
                  <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : restaurants?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.customerName}</TableCell>
                    <TableCell>{row.reservationDate}</TableCell>
                    <TableCell>{row.reservationTime}</TableCell>
                    <TableCell>{row.numberOfGuests}</TableCell>
                    <TableCell>{row.seatingPreference}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "restaurant", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="contact" className="m-0">
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Message preview</TableHead>
                  <TableHead className="w-10">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {contacts?.length === 0 ? (
                  <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">No records found</TableCell></TableRow>
                ) : contacts?.map((row) => (
                  <TableRow key={row._id}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.subject}</TableCell>
                    <TableCell className="truncate max-w-[200px]">{row.message}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteDialog({ isOpen: true, type: "contact", id: row._id || "" })}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>
        </div>
      </Tabs>

      <AlertDialog open={deleteDialog.isOpen} onOpenChange={(isOpen) => setDeleteDialog({ ...deleteDialog, isOpen })}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Record</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this record? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-2">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
