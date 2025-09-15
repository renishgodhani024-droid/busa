import { AlumniRegisterForm } from "@/components/auth/alumni-register-form";
import { CampusConnectLogo } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AlumniRegisterPage() {
    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-6 md:p-8">
            <div className="w-full max-w-4xl">
                 <div className="absolute top-4 left-4">
                    <Button variant="ghost" asChild>
                        <Link href="/register">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Back
                        </Link>
                    </Button>
                </div>
                <Card className="shadow-2xl">
                    <CardHeader className="text-center">
                        <div className="mx-auto mb-4 flex items-center justify-center">
                            <CampusConnectLogo className="h-14 w-14 text-primary" />
                        </div>
                        <CardTitle className="font-headline text-3xl tracking-tight">Alumni Registration</CardTitle>
                        <CardDescription>
                            Reconnect with your peers and mentor the next generation.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <AlumniRegisterForm />
                    </CardContent>
                </Card>
            </div>
        </main>
    );
}
