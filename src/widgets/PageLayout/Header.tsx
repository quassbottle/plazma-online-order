import { Container, Logo, Typography } from "@shared/ui";

export const Header = ({ buyerName }: { buyerName?: string }) => (
  <header className="bg-header text-header-foreground">
    <Container className="flex h-14 items-center justify-between gap-3 tablet:h-17">
      <Logo />
      <Typography className="max-w-[45%] text-right max-tablet:text-xs">{buyerName}</Typography>
    </Container>
  </header>
);
