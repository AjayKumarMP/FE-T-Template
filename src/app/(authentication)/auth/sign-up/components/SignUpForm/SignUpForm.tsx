'use client';

import { useSearchParams } from 'next/navigation';

import { zodResolver } from '@hookform/resolvers/zod';
import { sendGAEvent } from '@next/third-parties/google';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { LoadingButton } from '@/components/LoadingButton';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { toast, useToast } from '@/components/ui/use-toast';

import { PasswordInput } from '@/app/(authentication)/auth/sign-in/components/PasswordInput';
import { RECAPTCHA_SITE_KEY } from '@/constants';
import { signInWithGoogle, signUpWithEmailAndPassword } from '@/services';

import { createHandleAuthError } from '../../../hooks';

const FormSchema = z.object({
  email: z.string().email({
    message: 'Please enter a valid email address.',
  }),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters long')
    .max(64, 'Password cannot exceed 64 characters')
    .regex(/^\S+$/, 'Password cannot contain whitespace')
    .regex(
      /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
      'Password must contain at least 1 uppercase letter, 1 lowercase letter, 1 digit, and 1 special character',
    ),
  firstName: z.string().min(1, {
    message: 'Please enter your first name.',
  }),
  lastName: z.string().min(1, {
    message: 'Please enter your last name.',
  }),
  termsAccepted: z.boolean().refine(val => val === true, {
    message: 'You must accept privacy policy and terms of service to proceed.',
  }),
});

export function SignUpForm() {
  const searchParams = useSearchParams();
  const { dismiss } = useToast();

  const { mutate, isPending } = useMutation({
    mutationFn: async ({
      termsAccepted,
      ...data
    }: z.infer<typeof FormSchema>) => {
      const reCAPTCHAToken = await window.grecaptcha.execute(
        RECAPTCHA_SITE_KEY as string,
        {
          action: 'signup',
        },
      );
      if (!termsAccepted) {
        throw new Error(
          'You must accept privacy policy and terms of service to proceed.',
        );
      }
      return signUpWithEmailAndPassword({
        ...data,
        reCaptcha: reCAPTCHAToken,
      });
    },
    onSuccess: () => {
      sendGAEvent('event', 'signup', {
        method: 'email',
      });
    },
    onError: error => {
      toast({
        title: 'An error occurred while signing up.',
        description: error.message || undefined,
        variant: 'error',
      });
    },
  });

  const { mutate: handleSignUpWithGoogle, isPending: isPendingGoogle } =
    useMutation({
      mutationFn: () => signInWithGoogle(true),
      onError: createHandleAuthError({
        title: 'An error occurred while authenticating with Google.',
        description:
          'Please try again and ensure you have a valid Google account. If this issue persists, please reach out to our support team for assistance.',
        variant: 'error',
      }),
      onMutate: () => {
        dismiss();
      },
    });

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: searchParams?.get('email') ?? '',
      password: '',
      termsAccepted: false,
    },
  });

  function onSubmit(data: z.infer<typeof FormSchema>) {
    return mutate(data);
  }

  const handleGoogleSignUp = () => {
    if (form.getValues('termsAccepted')) {
      handleSignUpWithGoogle();
    } else {
      form.setFocus('termsAccepted');
      void form.trigger(['termsAccepted']);
    }
  };

  return (
    <>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-6"
        >
          <div className="grid grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First Name</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      autoComplete="given-name"
                      placeholder="Enter first name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last Name</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      autoComplete="family-name"
                      placeholder="Enter last name"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Work email</FormLabel>
                <FormControl>
                  <Input
                    type="email"
                    autoComplete="work email"
                    placeholder="Enter work email"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <PasswordInput
                    autoComplete="new-password"
                    placeholder="Enter password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="termsAccepted"
            render={({ field }) => (
              <FormItem>
                <div className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl className="mt-0.5">
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={event => {
                        field.onChange(event);
                        void form.trigger(['termsAccepted']);
                      }}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel className="text-sm text-muted-foreground">
                      By creating an account, I acknowledge the{' '}
                      <a
                        href="https://www.tavus.io/privacy-policy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-primary"
                      >
                        Privacy Policy
                      </a>{' '}
                      and agree to the{' '}
                      <a
                        href="https://www.tavus.io/terms-of-service"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-primary"
                      >
                        Terms of Service
                      </a>
                    </FormLabel>
                  </div>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormMessage />
          <LoadingButton
            className="w-full"
            type="submit"
            disabled={isPending || isPendingGoogle}
            loading={isPending || isPendingGoogle}
          >
            Sign Up
          </LoadingButton>
        </form>
      </Form>
      <LoadingButton
        variant="outline"
        className="w-full"
        disabled={isPending || isPendingGoogle}
        loading={isPending || isPendingGoogle}
        onClick={handleGoogleSignUp as () => void}
      >
        <img src="/images/icon_google.svg" alt="google icon" />
        Sign Up with Google
      </LoadingButton>
    </>
  );
}
