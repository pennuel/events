// "use client"

// import { useState } from "react"
// // import { dummyUsers } from "@/lib/dummy-users"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
// import { Badge } from "@/components/ui/badge"
// import { Calendar } from "@/components/ui/calendar"

// export default function MentorPortal() {
//   const mentor = dummyUsers.mentor
//   const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
//   const [mentees, setMentees] = useState([
//     { ...dummyUsers.participant, meetingTime: "2025-02-01T10:00:00Z" },
//     {
//       id: "user5",
//       name: "Eve Davis",
//       email: "eve@example.com",
//       role: "participant",
//       teamId: "team2",
//       meetingTime: "2025-02-01T14:00:00Z",
//     },
//   ])

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-3xl font-bold mb-6">Mentor Portal</h1>
//       <div className="grid gap-6 md:grid-cols-2">
//         <Card>
//           <CardHeader>
//             <CardTitle>Mentor Profile</CardTitle>
//           </CardHeader>
//           <CardContent className="space-y-4">
//             <div className="flex items-center space-x-4">
//               <Avatar className="h-20 w-20">
//                 <AvatarImage src={`https://api.dicebear.com/6.x/initials/svg?seed=${mentor.name}`} alt={mentor.name} />
//                 <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
//               </Avatar>
//               <div>
//                 <h2 className="text-2xl font-semibold">{mentor.name}</h2>
//                 <p className="text-gray-500">{mentor.email}</p>
//               </div>
//             </div>
//             <div>
//               <h3 className="font-semibold mb-2">Expertise</h3>
//               <div className="flex flex-wrap gap-2">
//                 {mentor.expertise.map((skill) => (
//                   <Badge key={skill} variant="secondary">
//                     {skill}
//                   </Badge>
//                 ))}
//               </div>
//             </div>
//             <Button className="w-full">Update Profile</Button>
//           </CardContent>
//         </Card>
//         <Card>
//           <CardHeader>
//             <CardTitle>Mentorship Schedule</CardTitle>
//           </CardHeader>
//           <CardContent>
//             <Calendar mode="single" selected={selectedDate} onSelect={setSelectedDate} className="rounded-md border" />
//           </CardContent>
//         </Card>
//       </div>
//       <Card className="mt-6">
//         <CardHeader>
//           <CardTitle>Assigned Mentees</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-4">
//             {mentees.map((mentee) => (
//               <Card key={mentee.id}>
//                 <CardContent className="flex items-center justify-between p-4">
//                   <div className="flex items-center space-x-4">
//                     <Avatar>
//                       <AvatarImage
//                         src={`https://api.dicebear.com/6.x/initials/svg?seed=${mentee.name}`}
//                         alt={mentee.name}
//                       />
//                       <AvatarFallback>{mentee.name.charAt(0)}</AvatarFallback>
//                     </Avatar>
//                     <div>
//                       <h3 className="font-semibold">{mentee.name}</h3>
//                       <p className="text-sm text-gray-500">{mentee.email}</p>
//                     </div>
//                   </div>
//                   <div className="text-right">
//                     <p className="font-semibold">Next Meeting</p>
//                     <p className="text-sm text-gray-500">{new Date(mentee.meetingTime).toLocaleString()}</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         </CardContent>
//       </Card>
//     </div>
//   )
// }

