import { Form } from '@inertiajs/react';
import { Check, Copy, KeyRound } from 'lucide-react';
import { useState } from 'react';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { useClipboard } from '@/hooks/use-clipboard';
import { password as change } from '@/routes/customers';

/** Such as "kmtw-7294-hxpr": easy to read out on the phone, without letters that look alike. */
function suggest() {
    const pick = (from: string) =>
        Array.from(
            crypto.getRandomValues(new Uint32Array(4)),
            (n) => from[n % from.length],
        ).join('');

    return [
        pick('abcdefghjkmnpqrstuvwxyz'),
        pick('23456789'),
        pick('abcdefghjkmnpqrstuvwxyz'),
    ].join('-');
}

export default function NewPassword({
    customer,
}: {
    customer: { id: number; name: string };
}) {
    const [open, setOpen] = useState(false);
    const [saved, setSaved] = useState(false);
    const [value, setValue] = useState('');
    const [copied, copy] = useClipboard();

    return (
        <Dialog
            open={open}
            onOpenChange={(next) => {
                setOpen(next);
                setSaved(false);
                setValue(next ? suggest() : '');
            }}
        >
            <DialogTrigger asChild>
                <Button variant="outline">
                    <KeyRound aria-hidden />
                    Set a new password
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogTitle>
                    {saved
                        ? 'Password changed'
                        : `New website password for ${customer.name}`}
                </DialogTitle>
                <DialogDescription>
                    {saved
                        ? 'Copy it now and send it to the customer. You cannot see it again after closing this.'
                        : 'First make sure that you are really talking to this customer. The old password stops working and they are logged out everywhere. The password of the desktop app does not change.'}
                </DialogDescription>
                <Form
                    {...change.form(customer.id)}
                    options={{ preserveScroll: true }}
                    onSuccess={() => setSaved(true)}
                    className="grid gap-4"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="grid gap-2">
                                <Label htmlFor="new-password">Password</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="new-password"
                                        name="password"
                                        value={value}
                                        onChange={({ target }) =>
                                            setValue(target.value)
                                        }
                                        readOnly={saved}
                                        required
                                        minLength={8}
                                        autoComplete="off"
                                        spellCheck={false}
                                        className="font-mono"
                                    />
                                    {saved && (
                                        <Button
                                            type="button"
                                            onClick={() => void copy(value)}
                                        >
                                            {copied === value ? (
                                                <Check aria-hidden />
                                            ) : (
                                                <Copy aria-hidden />
                                            )}
                                            {copied === value
                                                ? 'Copied'
                                                : 'Copy'}
                                        </Button>
                                    )}
                                </div>
                                <InputError message={errors.password} />
                            </div>
                            {!saved && (
                                <Button disabled={processing}>
                                    {processing && <Spinner />}
                                    Change password
                                </Button>
                            )}
                        </>
                    )}
                </Form>
            </DialogContent>
        </Dialog>
    );
}
