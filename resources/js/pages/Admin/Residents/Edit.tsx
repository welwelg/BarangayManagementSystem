// resources/js/pages/Admin/Residents/Edit.tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm, usePage } from '@inertiajs/react';

// Define the Props interface
interface Props {
    resident: {
        id: number;
        first_name: string;
        middle_name?: string;
        last_name: string;
        suffix?: string;
        age: number;
        gender: string;
        zone: string;
        household_no: string;
        contact_no: string;
    };
}

const breadcrumbs = [
    {
        title: 'Edit Residents',
        href: '/admin/residents/edit',
    },
];

export default function Edit({ resident }: Props) {
    const { flash } = usePage().props;

    // --- Inertia useForm state ---
    const { data, setData, put, processing, errors } = useForm({
        first_name: resident.first_name || '',
        middle_name: resident.middle_name || '',
        last_name: resident.last_name || '',
        suffix: resident.suffix || '',
        age: resident.age || '',
        gender: resident.gender || '',
        zone: resident.zone || '',
        household_no: resident.household_no || '',
        contact_no: resident.contact_no || '',
    });

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        // Fixed: Use resident.id instead of data.id
        put(route('admin.residents.update', resident.id));
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Resident" />

            <div className="p-6">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Edit Resident</h1>
                    <Link href={route('admin.residents.index')}>
                        <Button variant="outline" className="m-5 bg-red-500 hover:bg-red-600">
                            Back
                        </Button>
                    </Link>
                </div>

                <Card>
                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6 p-6">
                            {/* Full width fields */}
                            <div className="grid gap-2">
                                <Label htmlFor="first_name">First Name</Label>
                                <Input
                                    id="first_name"
                                    type="text"
                                    placeholder="Input First Name"
                                    value={data.first_name}
                                    onChange={(e) => setData('first_name', e.target.value)}
                                    required
                                />
                                {errors.first_name && <span className="text-sm text-red-500">{errors.first_name}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="middle_name">Middle Name</Label>
                                <Input
                                    id="middle_name"
                                    type="text"
                                    placeholder="Input Middle Name"
                                    value={data.middle_name}
                                    onChange={(e) => setData('middle_name', e.target.value)}
                                />
                                {errors.middle_name && <span className="text-sm text-red-500">{errors.middle_name}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="last_name">Last Name</Label>
                                <Input
                                    id="last_name"
                                    type="text"
                                    placeholder="Input Last Name"
                                    value={data.last_name}
                                    onChange={(e) => setData('last_name', e.target.value)}
                                    required
                                />
                                {errors.last_name && <span className="text-sm text-red-500">{errors.last_name}</span>}
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="suffix">Suffix</Label>
                                <Input
                                    id="suffix"
                                    type="text"
                                    placeholder="Jr, Sr, III"
                                    value={data.suffix}
                                    onChange={(e) => setData('suffix', e.target.value)}
                                />
                                {errors.suffix && <span className="text-sm text-red-500">{errors.suffix}</span>}
                            </div>

                            {/* Two-column section */}
                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="age">Age</Label>
                                    <Input
                                        id="age"
                                        type="number"
                                        placeholder="30"
                                        value={data.age}
                                        onChange={(e) => setData('age', e.target.value)}
                                        required
                                    />
                                    {errors.age && <span className="text-sm text-red-500">{errors.age}</span>}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="gender">Gender</Label>
                                    <Select value={data.gender} onValueChange={(value) => setData('gender', value)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Gender" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="male">Male</SelectItem>
                                            <SelectItem value="female">Female</SelectItem>
                                            <SelectItem value="other">Other</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    {errors.gender && <span className="text-sm text-red-500">{errors.gender}</span>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <Label htmlFor="zone">Zone</Label>
                                    <Input
                                        id="zone"
                                        type="text"
                                        placeholder="Zone 1"
                                        value={data.zone}
                                        onChange={(e) => setData('zone', e.target.value)}
                                        required
                                    />
                                    {errors.zone && <span className="text-sm text-red-500">{errors.zone}</span>}
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="household_no">Household #</Label>
                                    <Input
                                        id="household_no"
                                        type="text"
                                        placeholder="123"
                                        value={data.household_no}
                                        onChange={(e) => setData('household_no', e.target.value)}
                                        required
                                    />
                                    {errors.household_no && <span className="text-sm text-red-500">{errors.household_no}</span>}
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="contact_no">Contact</Label>
                                <Input
                                    id="contact_no"
                                    type="tel"
                                    placeholder="09123456789"
                                    value={data.contact_no}
                                    onChange={(e) => setData('contact_no', e.target.value)}
                                    required
                                />
                                {errors.contact_no && <span className="text-sm text-red-500">{errors.contact_no}</span>}
                            </div>
                        </CardContent>

                        <CardFooter className="gap-2">
                            <Button type="submit" disabled={processing}>
                                {processing ? 'Updating...' : 'Update Resident'}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </AppLayout>
    );
}
