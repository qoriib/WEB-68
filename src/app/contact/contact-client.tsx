"use client";

import { useState } from "react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { profile } from "@/data/profile";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  message: z.string().min(10, "Pesan minimal 10 karakter")
});

type ContactFormValues = z.infer<typeof contactSchema>;

export default function ContactClient() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: ""
    }
  });

  async function onSubmit(values: ContactFormValues) {
    setSubmitted(false);
    await new Promise((r) => setTimeout(r, 900));
    console.log("Contact form submitted:", values);
    setSubmitted(true);
    reset();
  }

  return (
    <Container className="py-12 md:py-20">
      <SectionHeading
        title="Contact"
        description="Kirim pesan melalui form. Ini hanya frontend (mock) tanpa backend."
      />

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2 md:p-8">
          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="name">Nama</Label>
                <Input id="name" placeholder="Nama kamu" {...register("name")} />
                {errors.name ? (
                  <p className="text-xs text-red-500">{errors.name.message}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" placeholder="nama@email.com" {...register("email")} />
                {errors.email ? (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                ) : null}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">Pesan</Label>
              <Textarea
                id="message"
                placeholder="Tulis pesan kamu..."
                {...register("message")}
              />
              {errors.message ? (
                <p className="text-xs text-red-500">{errors.message.message}</p>
              ) : null}
            </div>

            <div className="flex items-center gap-3">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <span className="inline-flex items-center gap-2">
                    <LoadingSpinner className="h-4 w-4" />
                    Mengirim...
                  </span>
                ) : (
                  "Kirim Pesan"
                )}
              </Button>
              {submitted ? (
                <p className="text-sm text-muted-foreground">
                  Pesan terkirim (mock). Terima kasih!
                </p>
              ) : null}
            </div>
          </form>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
            <p className="text-sm font-medium">Alternatif Contact</p>
            <div className="mt-4 space-y-2 text-sm">
              <a className="text-muted-foreground hover:text-foreground" href={profile.links.email}>
                {profile.email}
              </a>
              <a className="text-muted-foreground hover:text-foreground" href={profile.links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a className="text-muted-foreground hover:text-foreground" href={profile.links.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
            <p className="text-sm font-medium">Catatan</p>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
              Untuk versi produksi, form ini bisa dihubungkan ke email service atau backend.
            </p>
          </div>
        </aside>
      </div>
    </Container>
  );
}
