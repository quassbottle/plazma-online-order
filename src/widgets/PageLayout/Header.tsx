import { CircleUserRound } from "lucide-react";
import { Container, Logo, Typography } from "@shared/ui";

export const Header = ({ buyerName }: { buyerName?: string }) => (
  <header className="bg-header text-header-foreground">
    <Container className="flex h-14 items-center justify-between gap-3 tablet:h-17">
      <Logo />
      {buyerName && (
        <div className="flex min-w-0 items-center gap-2 tablet:gap-3">
          <Typography className="text-right max-tablet:text-xs">{buyerName}</Typography>
          <CircleUserRound aria-hidden="true" className="size-5 shrink-0 tablet:size-6" />
        </div>
      )}
    </Container>
  </header>
);
