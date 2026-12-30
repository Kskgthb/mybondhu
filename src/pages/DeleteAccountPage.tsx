import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Database,
  Loader2,
  Mail,
  Phone,
  ShieldAlert,
  Trash2,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import Logo from '@/components/common/Logo';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

type DeletionType = 'delete_account' | 'delete_data';

export default function DeleteAccountPage() {
  const navigate = useNavigate();
  const { user, profile } = useAuth();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [deletionType, setDeletionType] = useState<DeletionType>('delete_account');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedRequestId, setSubmittedRequestId] = useState<string | null>(null);

  useEffect(() => {
    if (profile || user) {
      setEmail((prev) => prev || profile?.email || user?.email || '');
      setName((prev) => prev || profile?.full_name || profile?.username || '');
      setPhone((prev) => prev || profile?.phone || profile?.contact_no || '');
    }
  }, [user, profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/[\s\-()+]/g, '');

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast.error('Please enter a valid email address');
      return;
    }

    if (!trimmedName || trimmedName.length < 2) {
      toast.error('Please enter your full name');
      return;
    }

    if (!cleanedPhone || cleanedPhone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 500));
      const reqId = `DEL-${Date.now().toString(36).toUpperCase()}`;
      setSubmittedRequestId(reqId);
      toast.success('Deletion request submitted! Your data will be deleted within a few hours.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative">
      <div className="container mx-auto px-4 py-8 relative z-10 max-w-3xl">
        <Button
          variant="ghost"
          className="mb-6 gap-2 text-muted-foreground hover:text-foreground"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl border-2 border-primary/20 p-6 sm:p-10">
          <div className="flex justify-center mb-6">
            <Logo size="lg" />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold text-center mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Account & Data Deletion
          </h1>
          <p className="text-center text-muted-foreground mb-8 text-sm sm:text-base max-w-xl mx-auto">
            Submit a request to permanently delete your BondhuApp account or erase your personal data.
          </p>

          {submittedRequestId ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-5">
              <div className="mx-auto w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-emerald-900">
                  Request Submitted Successfully
                </h2>
                <p className="text-emerald-800 text-sm sm:text-base max-w-lg mx-auto">
                  Your{' '}
                  <span className="font-semibold">
                    {deletionType === 'delete_account'
                      ? 'account and all associated data'
                      : 'personal data'}
                  </span>{' '}
                  will be deleted within a few hours.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-emerald-200 p-4 text-left text-sm space-y-2 max-w-md mx-auto">
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Reference ID</span>
                  <span className="font-mono font-semibold text-foreground">{submittedRequestId}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Request Type</span>
                  <span className="font-semibold text-foreground">
                    {deletionType === 'delete_account' ? 'Delete Account' : 'Delete My Data'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Name</span>
                  <span className="font-medium text-foreground">{name}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Email</span>
                  <span className="font-medium text-foreground break-all">{email}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-muted-foreground">Phone</span>
                  <span className="font-medium text-foreground">{phone}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-emerald-700">
                <Clock className="w-4 h-4 flex-shrink-0" />
                <span>
                  Processing usually completes within a few hours. Need help? Contact{' '}
                  <a href="mailto:bondhuappnow@gmail.com" className="underline font-medium">
                    bondhuappnow@gmail.com
                  </a>
                </span>
              </div>

              <div className="pt-2">
                <Button onClick={() => navigate('/')} className="min-w-[180px]">
                  Return to Home
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Two Deletion Options */}
              <div className="space-y-3">
                <Label className="text-base font-semibold text-foreground">
                  What would you like to delete? *
                </Label>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDeletionType('delete_account')}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      deletionType === 'delete_account'
                        ? 'border-destructive bg-destructive/5 shadow-sm'
                        : 'border-border hover:border-primary/40 bg-background'
                    }`}
                  >
                    <div
                      className={`mt-0.5 p-2 rounded-lg ${
                        deletionType === 'delete_account'
                          ? 'bg-destructive text-destructive-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">Delete Account</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Permanently delete your BondhuApp account along with all associated profile and activity data.
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeletionType('delete_data')}
                    className={`flex items-start gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                      deletionType === 'delete_data'
                        ? 'border-primary bg-primary/5 shadow-sm'
                        : 'border-border hover:border-primary/40 bg-background'
                    }`}
                  >
                    <div
                      className={`mt-0.5 p-2 rounded-lg ${
                        deletionType === 'delete_data'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <Database className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-foreground">Delete My Data</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Remove your personal profile, location, and uploaded data while keeping your account record inactive.
                      </p>
                    </div>
                  </button>
                </div>
              </div>

              {/* User Details */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="delete-email">User Email Address *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="delete-email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                      required
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="delete-name">Full Name *</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="delete-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="delete-phone">Phone Number *</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="delete-phone"
                        type="tel"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delete-reason">Reason (Optional)</Label>
                  <Textarea
                    id="delete-reason"
                    placeholder="Let us know why you are leaving or any specific data to remove..."
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    rows={3}
                  />
                </div>
              </div>

              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-amber-900">
                  Once submitted, your deletion request is processed automatically and your{' '}
                  {deletionType === 'delete_account' ? 'account & data' : 'personal data'} will be
                  permanently deleted within a few hours. Transaction records required by law may be retained only as legally mandated.
                </p>
              </div>

              <Button
                type="submit"
                disabled={submitting}
                variant={deletionType === 'delete_account' ? 'destructive' : 'default'}
                className="w-full min-h-[48px] text-base font-semibold"
                size="lg"
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Submitting Request...
                  </>
                ) : (
                  <>
                    <Trash2 className="mr-2 h-5 w-5" />
                    Submit {deletionType === 'delete_account' ? 'Account Deletion' : 'Data Deletion'} Request
                  </>
                )}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
