import { BriefcaseIcon, CalendarIcon, ShieldIcon, UserIcon } from "lucide-react";
import { Button } from "../ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from "../ui/dialog";

type UserData = {
  jotai: { age: number; job: string; id: number }
  redux: { name: string; surename: string }
  zustand: { role: string; status: boolean }
}

export function InfoDialog({ user }: { user: UserData }) {
  const initials = `${user.redux.name[0]}${user.redux.surename[0]}`.toUpperCase()

  return (
    <Dialog>
      <DialogTrigger asChild>
        <p>Info</p>
      </DialogTrigger>
      <DialogContent className="p-0 overflow-hidden max-w-md">

        <div className="flex items-center gap-3 px-6 py-5 bg-muted border-b">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-medium text-sm shrink-0">
            {initials}
          </div>
          <div>
            <p className="font-medium text-base">{user.redux.name} {user.redux.surename}</p>
            <p className="text-sm text-muted-foreground">{user.jotai.job}</p>
          </div>
          <div className="ml-auto">
            <span className={`text-xs px-2 py-1 rounded-md font-medium ${
              user.zustand.status
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}>
              {user.zustand.status ? "Active" : "Not Active"}
            </span>
          </div>
        </div>

        <div className="px-6 py-5 space-y-4">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Personal</p>
          <div className="space-y-2">
            <InfoRow icon={<UserIcon size={16} />} label="Full name" value={`${user.redux.name} ${user.redux.surename}`} />
            <InfoRow icon={<CalendarIcon size={16} />} label="Age" value={String(user.jotai.age)} />
          </div>

          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Work</p>
          <div className="space-y-2">
            <InfoRow icon={<BriefcaseIcon size={16} />} label="Job" value={user.jotai.job} />
            <InfoRow icon={<ShieldIcon size={16} />} label="Role" value={user.zustand.role} />
          </div>
        </div>

        <DialogFooter className="px-6 py-4 border-t">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  )
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2.5 bg-muted rounded-lg">
      <span className="text-muted-foreground">{icon}</span>
      <div>
        <p className="text-[11px] text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  )
}