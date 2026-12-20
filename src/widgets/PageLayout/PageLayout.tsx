import type { PropsWithChildren, ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { Container } from "@shared/ui";

type PageLayoutProps = PropsWithChildren<{ buyerName?: string; footer?: ReactNode }>;

export const PageLayout = ({ children, buyerName, footer }: PageLayoutProps) => (
  <div className="flex min-h-dvh flex-col">
    <Header buyerName={buyerName} />

    <Container as="main" className="flex-1">
      {children}
    </Container>

    {footer && <Footer>{footer}</Footer>}
  </div>
);
