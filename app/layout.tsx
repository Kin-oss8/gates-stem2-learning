
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GATES | Grade 12 STEM Physics",
    description:
        "Learn physics concepts, understand formula derivations, and master problem-solving.",
        };

        export default function RootLayout({
          children,
          }: Readonly<{
            children: React.ReactNode;
            }>) {
              return (
                  <html lang="en">
                        <body style={{ margin: 0 }}>
                                {children}
                                      </body>
                                          </html>
                                            );
                                            }
                                            