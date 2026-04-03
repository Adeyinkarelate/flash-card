"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { useClerk, Show, UserButton } from "@clerk/nextjs";

const NAV_LINKS = ["Components", "Documentation", "Examples", "GitHub"];

const STATS = [
  { label: "Total Users", value: "12,483", change: "+12%", up: true },
  { label: "Revenue", value: "$48,290", change: "+8.2%", up: true },
  { label: "Active Projects", value: "342", change: "-3.1%", up: false },
  { label: "Conversion Rate", value: "4.7%", change: "+1.5%", up: true },
];

const TEAM = [
  { name: "Alice Martin", role: "Designer", initials: "AM", avatar: "" },
  { name: "Bob Chen", role: "Engineer", initials: "BC", avatar: "" },
  { name: "Clara Liu", role: "Product", initials: "CL", avatar: "" },
  { name: "David Park", role: "Marketing", initials: "DP", avatar: "" },
];

const TASKS = [
  { label: "UI Components", progress: 90, color: "bg-primary" },
  { label: "API Integration", progress: 64, color: "bg-primary" },
  { label: "Testing", progress: 40, color: "bg-primary" },
  { label: "Documentation", progress: 22, color: "bg-primary" },
];

export default function Home() {
  const [progress] = useState(64);
  const { openSignIn, openSignUp } = useClerk();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <span className="text-sm font-bold text-primary-foreground">S</span>
            </div>
            <span className="text-lg font-semibold tracking-tight">Shards UI</span>
          </div>
          <nav className="hidden gap-6 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {link}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Show when="signed-out">
              <Button variant="ghost" size="sm" onClick={() => openSignIn()}>Sign In</Button>
              <Button size="sm" onClick={() => openSignUp()}>Sign Up</Button>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
            {/* Mobile menu */}
            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="outline" size="icon" className="md:hidden" />
                }
              >
                <span className="sr-only">Open menu</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Shards UI</SheetTitle>
                  <SheetDescription>Navigation menu</SheetDescription>
                </SheetHeader>
                <nav className="mt-6 flex flex-col gap-4">
                  {NAV_LINKS.map((link) => (
                    <a key={link} href="#" className="text-sm font-medium hover:text-primary">
                      {link}
                    </a>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-16 px-6 py-16">
        {/* ── Hero ── */}
        <section className="text-center">
          <Badge variant="secondary" className="mb-4">shadcn/ui · Next.js · Tailwind CSS</Badge>
          <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-6xl">
            Build faster with{" "}
            <span className="underline decoration-primary decoration-4 underline-offset-4">
              Shards UI
            </span>
          </h1>
          <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground">
            A beautiful, accessible, and composable component kit built on top of
            shadcn/ui. Everything you need to ship a polished product.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Dialog>
              <DialogTrigger render={<Button size="lg" />}>
                Get Started Free
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Welcome to Shards UI</DialogTitle>
                  <DialogDescription>
                    Create your account to start building with our component kit.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit">Create Account</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button size="lg" variant="outline">View Components</Button>
          </div>
        </section>

        <Separator />

        {/* ── Stats ── */}
        <section>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Dashboard Overview</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <Card key={stat.label}>
                <CardHeader className="pb-2">
                  <CardDescription>{stat.label}</CardDescription>
                  <CardTitle className="text-3xl">{stat.value}</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant={stat.up ? "default" : "destructive"} className="text-xs">
                    {stat.change} from last month
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ── Tabs showcase ── */}
        <section>
          <h2 className="mb-6 text-2xl font-semibold tracking-tight">Component Showcase</h2>
          <Tabs defaultValue="forms">
            <TabsList className="mb-6">
              <TabsTrigger value="forms">Forms</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="progress">Progress</TabsTrigger>
              <TabsTrigger value="loading">Loading</TabsTrigger>
            </TabsList>

            {/* Forms Tab */}
            <TabsContent value="forms">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Contact Form</CardTitle>
                    <CardDescription>Reach out and we&apos;ll get back to you.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="first">First Name</Label>
                        <Input id="first" placeholder="Alice" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="last">Last Name</Label>
                        <Input id="last" placeholder="Martin" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input id="contact-email" type="email" placeholder="alice@example.com" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Select>
                        <SelectTrigger id="subject">
                          <SelectValue placeholder="Select a subject" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General Inquiry</SelectItem>
                          <SelectItem value="support">Support</SelectItem>
                          <SelectItem value="billing">Billing</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" placeholder="How can we help?" rows={4} />
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Send Message</Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Button Variants</CardTitle>
                    <CardDescription>All available button styles.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Button>Default</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="destructive">Destructive</Button>
                    <Button variant="link">Link</Button>
                    <Button disabled>Disabled</Button>
                    <Button size="sm">Small</Button>
                    <Button size="lg">Large</Button>
                    <Button size="icon" variant="outline">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                    </Button>
                  </CardContent>
                  <Separator />
                  <CardHeader>
                    <CardTitle>Badge Variants</CardTitle>
                    <CardDescription>Status indicators and labels.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-3">
                    <Badge>Default</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="outline">Outline</Badge>
                    <Badge variant="destructive">Destructive</Badge>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Team Tab */}
            <TabsContent value="team">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TEAM.map((member) => (
                  <Card key={member.name} className="text-center">
                    <CardHeader className="items-center pb-2">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={member.avatar} alt={member.name} />
                        <AvatarFallback className="text-lg">{member.initials}</AvatarFallback>
                      </Avatar>
                      <CardTitle className="text-base">{member.name}</CardTitle>
                      <CardDescription>{member.role}</CardDescription>
                    </CardHeader>
                    <CardFooter className="justify-center gap-2">
                      <Badge variant="secondary">{member.role}</Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button variant="ghost" size="icon" className="h-7 w-7" />
                          }
                        >
                          <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="5" cy="12" r="2" />
                            <circle cx="12" cy="12" r="2" />
                            <circle cx="19" cy="12" r="2" />
                          </svg>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                          <DropdownMenuItem>Send Message</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-destructive">Remove</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Progress Tab */}
            <TabsContent value="progress">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Progress</CardTitle>
                    <CardDescription>Track milestone completion across workstreams.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {TASKS.map((task) => (
                      <div key={task.label} className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="font-medium">{task.label}</span>
                          <span className="text-muted-foreground">{task.progress}%</span>
                        </div>
                        <Progress value={task.progress} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Overall Completion</CardTitle>
                    <CardDescription>Current sprint completion rate.</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-col items-center justify-center gap-4 py-8">
                    <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-8 border-muted">
                      <div className="text-center">
                        <div className="text-4xl font-bold">{progress}%</div>
                        <div className="text-xs text-muted-foreground">Complete</div>
                      </div>
                    </div>
                    <Progress value={progress} className="w-full" />
                    <p className="text-sm text-muted-foreground">
                      {progress} of 100 tasks completed this sprint
                    </p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Loading Tab */}
            <TabsContent value="loading">
              <div className="grid gap-6 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <Skeleton className="h-6 w-32" />
                    <Skeleton className="h-4 w-48" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-24" />
                      </div>
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                    <Skeleton className="h-4 w-4/6" />
                    <Skeleton className="h-20 w-full rounded-lg" />
                  </CardContent>
                  <CardFooter className="gap-2">
                    <Skeleton className="h-9 w-24" />
                    <Skeleton className="h-9 w-24" />
                  </CardFooter>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Loading States</CardTitle>
                    <CardDescription>Skeleton components for loading UI.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">List items</p>
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="flex items-center gap-3">
                          <Skeleton className="h-8 w-8 rounded-md" />
                          <div className="flex-1 space-y-1">
                            <Skeleton className="h-3 w-3/4" />
                            <Skeleton className="h-3 w-1/2" />
                          </div>
                          <Skeleton className="h-6 w-16 rounded-full" />
                        </div>
                      ))}
                    </div>
                    <Separator />
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Image placeholder</p>
                      <Skeleton className="aspect-video w-full rounded-xl" />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* ── CTA ── */}
        <section className="rounded-2xl bg-primary p-10 text-center text-primary-foreground">
          <h2 className="mb-3 text-3xl font-bold">Ready to build something great?</h2>
          <p className="mx-auto mb-6 max-w-md text-primary-foreground/80">
            Start with Shards UI and ship a production-ready product in record time.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button size="lg" variant="secondary">
              Browse Components
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              Read the Docs
            </Button>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        <p>
          Built with{" "}
          <a href="https://ui.shadcn.com" className="font-medium text-foreground hover:underline">
            shadcn/ui
          </a>{" "}
          ·{" "}
          <a href="https://nextjs.org" className="font-medium text-foreground hover:underline">
            Next.js
          </a>{" "}
          · Tailwind CSS
        </p>
      </footer>
    </div>
  );
}
