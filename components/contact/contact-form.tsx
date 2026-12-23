'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Send } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { services } from '@/content/services';
import { siteConfig } from '@/lib/site';

const schema = z.object({
  name: z.string().min(2, 'Enter your name'),
  email: z.string().email('Enter a valid email'),
  phone: z.string().min(7, 'Enter a phone number'),
  business: z.string().min(2, 'Enter your business name'),
  service: z.string().min(1, 'Choose a service'),
  message: z.string().min(10, 'Tell me a little about your goal')
});

type FormValues = z.infer<typeof schema>;
type SubmitState = 'idle' | 'success' | 'error';

export function ContactForm() {
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setSubmitState('idle');

    const response = await fetch(`https://formsubmit.co/ajax/${siteConfig.email}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        _subject: 'New consultation request from Digital Shreejal website',
        _template: 'table',
        _captcha: 'false',
        name: values.name,
        email: values.email,
        phone: values.phone,
        business: values.business,
        service: values.service,
        message: values.message
      })
    });

    if (!response.ok) {
      setSubmitState('error');
      return;
    }

    setSubmitState('success');
    reset();
    window.location.assign('https://consultation.shreejalmaharjan1.com.np/thank-you');
  };

  const input = 'focus-ring mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl border border-line bg-white p-6 shadow-premium">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Name
          <input {...register('name')} autoComplete="name" className={input} />
        </label>
        <label className="text-sm font-medium">
          Email
          <input {...register('email')} type="email" autoComplete="email" className={input} />
        </label>
        <label className="text-sm font-medium">
          Phone
          <input {...register('phone')} type="tel" autoComplete="tel" className={input} />
        </label>
        <label className="text-sm font-medium">
          Business Name
          <input {...register('business')} autoComplete="organization" className={input} />
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Service Interested In
          <select {...register('service')} className={input}>
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium sm:col-span-2">
          Message
          <textarea {...register('message')} rows={5} className={input} />
        </label>
      </div>

      <div className="mt-3 grid gap-1 text-sm text-red-600">
        {Object.values(errors).map((error) => (
          <span key={error.message}>{error.message}</span>
        ))}
      </div>

      {submitState === 'success' ? (
        <p className="mt-4 rounded-xl bg-success/10 p-3 text-sm font-medium text-ink">
          Thanks. Your message was submitted to {siteConfig.email}.
        </p>
      ) : null}

      {submitState === 'error' ? (
        <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
          The form could not be submitted. Please email {siteConfig.email} directly.
        </p>
      ) : null}

      <Button type="submit" className="mt-6" variant="primary">
        {isSubmitting ? (
          'Submitting...'
        ) : (
          <>
            <Send size={16} /> Submit Form
          </>
        )}
      </Button>
    </form>
  );
}
