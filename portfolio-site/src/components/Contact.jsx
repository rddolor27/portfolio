import React, { useRef, useEffect, useContext, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Check, CircleCheck, Copy } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

import profile from '../data/profile';
import useOnScreen, { SECTION_SPY } from '../hooks/useScreenView';
import { AppContext } from '../providers/AppStateProvider';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

// EmailJS sends from the browser; its public key is meant to be client-side
const EMAILJS = { service: 'service_9mf55uv', template: 'template_2pweal5', publicKey: 'zlCWaO64DPLn7rWrx' };

const COPY_LABEL = {
    idle: 'Copy address',
    done: 'Copied',
    fail: 'Press Ctrl+C to copy',
};

// Email first: the address large with a Copy button, then LinkedIn and GitHub. The form opens on request.
function Contact() {
    const form = useRef(null);
    const copyTimer = useRef(null);
    const [copyState, setCopyState] = useState('idle');
    const [formOpen, setFormOpen] = useState(false);
    const [sendState, setSendState] = useState('idle'); // idle | sending | sent | error
    const { setInContactsSection } = useContext(AppContext);

    const ref = useRef(null);
    const isVisible = useOnScreen(ref, SECTION_SPY);

    useEffect(() => {
        setInContactsSection(isVisible);
    }, [isVisible, setInContactsSection]);

    useEffect(() => () => clearTimeout(copyTimer.current), []);

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(profile.email);
            setCopyState('done');
        } catch {
            setCopyState('fail');
        }
        clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => setCopyState('idle'), 2000);
    };

    const toggleForm = () => {
        setFormOpen((open) => !open);
        setSendState('idle');
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setSendState('sending');
        emailjs.sendForm(EMAILJS.service, EMAILJS.template, form.current, EMAILJS.publicKey).then(
            () => setSendState('sent'),
            (error) => {
                console.error(error?.text || error);
                setSendState('error');
            }
        );
    };

    return (
        <section ref={ref} id="contacts-section" className="section-pad">
            <div className="wrap">
                <div className="cta">
                    <span className="shape cta-circle loop" aria-hidden="true" />
                    <span className="shape cta-pill loop" aria-hidden="true" />
                    <span className="shape cta-quarter loop" aria-hidden="true" />

                    <h2 className="h-section max-w-[21ch]">Have a role or a project? Email me.</h2>

                    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <a href={`mailto:${profile.email}`} className="cta-email">
                            {profile.email}
                        </a>
                        <button
                            type="button"
                            onClick={copyEmail}
                            className={cn(buttonVariants({ variant: 'white', size: 'xl' }), 'min-w-[176px] max-md:w-full')}
                        >
                            {copyState === 'done' ? (
                                <Check className="h-4 w-4" aria-hidden="true" />
                            ) : (
                                <Copy className="h-4 w-4" aria-hidden="true" />
                            )}
                            <span aria-live="polite">
                                <span key={copyState} className="swap">{COPY_LABEL[copyState]}</span>
                            </span>
                        </button>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-2.5">
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-pill on-brand">
                            <FaLinkedinIn className="h-[18px] w-[18px]" aria-hidden="true" />
                            LinkedIn
                        </a>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-pill on-brand">
                            <FaGithub className="h-[18px] w-[18px]" aria-hidden="true" />
                            GitHub
                        </a>
                        <button
                            type="button"
                            onClick={toggleForm}
                            aria-expanded={formOpen}
                            aria-controls="contact-form"
                            className="social-pill on-brand"
                        >
                            {formOpen ? 'Hide the form' : 'Prefer a form?'}
                        </button>
                    </div>

                    {formOpen && (
                        <form id="contact-form" ref={form} onSubmit={sendEmail} aria-label="Contact form" className="cta-form">
                            {sendState === 'sent' ? (
                                <p role="status" className="flex items-center gap-2.5 font-[560]">
                                    <CircleCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
                                    Message sent. Thanks for reaching out.
                                </p>
                            ) : (
                                <>
                                    <div className="grid gap-[18px] md:grid-cols-2">
                                        <div className="cta-field">
                                            <label htmlFor="contact-name">Name</label>
                                            <input id="contact-name" name="from_name" type="text" autoComplete="name" required />
                                        </div>
                                        <div className="cta-field">
                                            <label htmlFor="contact-email">Email</label>
                                            <input id="contact-email" name="from_email" type="email" autoComplete="email" required />
                                        </div>
                                    </div>
                                    <div className="cta-field">
                                        <label htmlFor="contact-message">Message</label>
                                        <textarea id="contact-message" name="message" rows={5} required />
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                                        <button
                                            type="submit"
                                            disabled={sendState === 'sending'}
                                            className={buttonVariants({ variant: 'white', size: 'xl' })}
                                        >
                                            {sendState === 'sending' ? 'Sending…' : 'Send message'}
                                        </button>
                                        {sendState === 'error' && (
                                            <p role="alert" className="font-[540]">
                                                The message didn't send. Try again, or email {profile.email} directly.
                                            </p>
                                        )}
                                    </div>
                                </>
                            )}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}

export default Contact;
