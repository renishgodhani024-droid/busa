import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, User, UserCog, GraduationCap, ArrowLeft } from 'lucide-react';
import { CampusConnectLogo } from '@/components/icons';

const userTypes = [
  {
    name: 'Student',
    description: 'For current students to access campus resources.',
    icon: User,
    href: '/register/student',
  },
  {
    name: 'Alumni',
    description: 'Stay connected with the community and network.',
    icon: GraduationCap,
    href: '/register/alumni',
  },
  {
    name: 'Admin',
    description: 'For authorized staff and administrators.',
    icon: UserCog,
    href: '/register/admin',
  },
];

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex items-center justify-center">
              <CampusConnectLogo className="h-14 w-14 text-primary" />
            </div>
            <h1 className="font-headline text-4xl font-bold tracking-tight">Create Your Account</h1>
            <p className="mt-2 text-muted-foreground">Choose your role to get started.</p>
        </div>

        <div className="grid gap-4">
          {userTypes.map((userType) => {
            const Icon = userType.icon;
            return (
              <Link href={userType.href} key={userType.name} legacyBehavior passHref>
                <a className="block">
                  <Card className="transform-gpu transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                    <CardHeader className="flex flex-row items-center gap-4">
                      <div className="rounded-lg bg-primary/10 p-3">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="font-headline text-xl">{userType.name}</CardTitle>
                        <CardDescription className="mt-1">{userType.description}</CardDescription>
                      </div>
                      <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                    </CardHeader>
                  </Card>
                </a>
              </Link>
            );
          })}
        </div>
        <div className="mt-8 text-center">
            <Button variant="ghost" asChild>
                <Link href="/">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Login
                </Link>
            </Button>
        </div>
      </div>
    </main>
  );
}
