import type { ReactNode } from "react";
import { Container } from "@shared/ui";

export type FooterProps = {
  children?: ReactNode;
};

export const Footer = ({ children }: FooterProps) => {
  return (
    <Container
      as="footer"
      className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border py-6.5 text-muted tablet:mt-12"
    >
      {children}
    </Container>
  );
};
