'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'

interface FormData {
    name: string
    email: string
    message: string
}

interface ContactFormProps {
    formspreeEndpoint?: string
}

export default function ContactForm({ formspreeEndpoint }: ContactFormProps) {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormData>()

    const onSubmit = async (data: FormData) => {
        setIsSubmitting(true)
        setSubmitStatus('idle')

        try {
            // Use Formspree if endpoint provided, otherwise just show success
            if (formspreeEndpoint) {
                const response = await fetch(formspreeEndpoint, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
                })

                if (!response.ok) throw new Error('Failed to send message')
            }

            setSubmitStatus('success')
            reset()

            // Auto-dismiss success message after 5 seconds
            setTimeout(() => {
                setSubmitStatus('idle')
            }, 5000)
        } catch (error) {
            console.error('Form submission error:', error)
            setSubmitStatus('error')

            // Auto-dismiss error message after 5 seconds
            setTimeout(() => {
                setSubmitStatus('idle')
            }, 5000)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="w-full max-w-2xl mx-auto">
            {/* Status Messages */}
            <AnimatePresence>
                {submitStatus === 'success' && (
                    <motion.div
                        className="mb-6 p-4 rounded-lg bg-accent-green/10 border border-accent-green/30 flex items-center gap-3"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <CheckCircle className="w-5 h-5 text-accent-green flex-shrink-0" />
                        <p className="text-accent-green font-medium">
                            Message sent successfully! I&apos;ll get back to you soon.
                        </p>
                    </motion.div>
                )}

                {submitStatus === 'error' && (
                    <motion.div
                        className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center gap-3"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                    >
                        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                        <p className="text-red-500 font-medium">
                            Failed to send message. Please try again or email me directly.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name Field */}
                <div>
                    <label
                        htmlFor="name"
                        className="block text-sm font-medium text-text-primary mb-2"
                    >
                        Name
                    </label>
                    <input
                        id="name"
                        type="text"
                        {...register('name', {
                            required: 'Name is required',
                            minLength: {
                                value: 2,
                                message: 'Name must be at least 2 characters',
                            },
                        })}
                        className={`
              w-full px-4 py-3 rounded-lg bg-primary-cardBg border
              text-text-primary placeholder-text-tertiary
              focus:outline-none focus:ring-2 focus:ring-accent-cyan/50
              transition-all duration-200
              ${errors.name
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-accent-cyan/20 focus:border-accent-cyan'
                            }
            `}
                        placeholder="Your name"
                        disabled={isSubmitting}
                    />
                    {errors.name && (
                        <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                    )}
                </div>

                {/* Email Field */}
                <div>
                    <label
                        htmlFor="email"
                        className="block text-sm font-medium text-text-primary mb-2"
                    >
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        {...register('email', {
                            required: 'Email is required',
                            pattern: {
                                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                message: 'Invalid email address',
                            },
                        })}
                        className={`
              w-full px-4 py-3 rounded-lg bg-primary-cardBg border
              text-text-primary placeholder-text-tertiary
              focus:outline-none focus:ring-2 focus:ring-accent-cyan/50
              transition-all duration-200
              ${errors.email
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-accent-cyan/20 focus:border-accent-cyan'
                            }
            `}
                        placeholder="your.email@example.com"
                        disabled={isSubmitting}
                    />
                    {errors.email && (
                        <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                {/* Message Field */}
                <div>
                    <label
                        htmlFor="message"
                        className="block text-sm font-medium text-text-primary mb-2"
                    >
                        Message
                    </label>
                    <textarea
                        id="message"
                        rows={6}
                        {...register('message', {
                            required: 'Message is required',
                            minLength: {
                                value: 10,
                                message: 'Message must be at least 10 characters',
                            },
                        })}
                        className={`
              w-full px-4 py-3 rounded-lg bg-primary-cardBg border
              text-text-primary placeholder-text-tertiary
              focus:outline-none focus:ring-2 focus:ring-accent-cyan/50
              transition-all duration-200 resize-none
              ${errors.message
                                ? 'border-red-500 focus:border-red-500'
                                : 'border-accent-cyan/20 focus:border-accent-cyan'
                            }
            `}
                        placeholder="Tell me about your project, question, or just say hello..."
                        disabled={isSubmitting}
                    />
                    {errors.message && (
                        <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`
            w-full px-8 py-4 rounded-lg font-semibold
            flex items-center justify-center gap-2
            transition-all duration-300
            ${isSubmitting
                            ? 'bg-accent-cyan/50 cursor-not-allowed'
                            : 'bg-gradient-to-r from-accent-cyan to-accent-purple hover:shadow-lg hover:shadow-accent-cyan/30 hover:scale-105'
                        }
            text-white
          `}
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send className="w-5 h-5" />
                            Send Message
                        </>
                    )}
                </button>
            </form>

            {/* Privacy Note */}
            <p className="mt-4 text-xs text-text-tertiary text-center">
                Your information is safe and will only be used to respond to your message.
            </p>
        </div>
    )
}
