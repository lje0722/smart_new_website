import { useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { isIncomplete, submitForm, type FormName } from '../lib/forms';
import { ui, type Locale } from '../content/site';

interface DemoFormProps {
  name: FormName;
  locale: Locale;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

type Status = 'idle' | 'incomplete' | 'sending' | 'sent' | 'failed';

/** Wraps the enquiry and job-application forms and sends them to Wix Forms (src/lib/forms.ts). */
export function DemoForm({ name, locale, className, style, children }: DemoFormProps) {
  const [status, setStatus] = useState<Status>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const data = new FormData(form);
    if (isIncomplete(name, data)) return setStatus('incomplete');
    setStatus('sending');
    try {
      await submitForm(name, data);
      form.reset();
      setStatus('sent');
    } catch (error) {
      console.error(error);
      setStatus('failed');
    }
  };

  const messages = ui[locale].form;
  return (
    <form className={className} style={style} onSubmit={onSubmit}>
      {children}
      {status !== 'idle' && (
        <p className="form-status" role="status">
          {status === 'incomplete' ? messages.incomplete[name] : messages[status]}
        </p>
      )}
    </form>
  );
}
