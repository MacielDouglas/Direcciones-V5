"use client";

import { LayoutDashboard, LogOut, ShieldCheck, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { authClient, useAuth } from "@/lib/auth-client";
import { cn } from "@/lib/utils";
import { Avatar } from "@/ui/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/components/ui/dropdown-menu";

interface UserMenuProps {
  className?: string;
  slug?: string;
}

export function UserMenu({ className, slug }: UserMenuProps) {
  const { session, status } = useAuth();
  const router = useRouter();

  const isSuperUser = (session?.user as { isSuperUser?: boolean })?.isSuperUser ?? false;

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: { onSuccess: () => router.replace("/login") },
    });
  };

  const handleProfile = () => {
    if (slug) {
      router.push(`/${slug}/profile`);
    } else {
      router.push("/profile");
    }
  };

  const handleAdmin = () => {
    router.push("/admin");
  };

  if (status !== "authenticated" || !session?.user) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar
          className={cn(
            "h-8 w-8 cursor-pointer hover:ring-2 hover:ring-ring hover:ring-offset-2 transition-all",
            className,
          )}
          src={session?.user?.image}
          alt={`Foto de ${session?.user?.name ?? "usuário"}`}
          fallback={session?.user?.name?.[0] ?? "?"}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 min-w-[14rem]">
        <DropdownMenuGroup>
          <DropdownMenuLabel className="font-semibold">{session.user.name}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />

        {isSuperUser && (
          <DropdownMenuItem onClick={handleAdmin} className="flex items-center gap-2">
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Administração
            <ShieldCheck className="ml-auto h-3.5 w-3.5 text-primary" aria-hidden="true" />
          </DropdownMenuItem>
        )}

        <DropdownMenuItem onClick={handleProfile} className="flex items-center gap-2">
          <User className="h-4 w-4" aria-hidden="true" />
          Perfil
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={handleSignOut}
          className="flex items-center gap-2 text-destructive focus:text-destructive"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Sair
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
