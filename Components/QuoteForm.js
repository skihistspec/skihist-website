import React, { useState } from "react";
import { QuoteRequest } from "@/entities/QuoteRequest";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle, Send } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function QuoteForm() {
    const [formData, setFormData] = useState({
        client_name: "",
        email: "",
        phone: "",
        project_type: "",
        project_description: "",
        timeline: "",
        budget_range: "",
        location: "",
        additional_notes: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await QuoteRequest.create(formData);
            setSubmitted(true);
            setFormData({
                client_name: "",
                email: "",
                phone: "",
                project_type: "",
                project_description: "",
                timeline: "",
                budget_range: "",
                location: "",
                additional_notes: ""
            });
        } catch (error) {
            console.error("Error submitting quote request:", error);
        }

        setIsSubmitting(false);
    };

    if (submitted) {
        return (
            <section id="quote" className="py-20 bg-white">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                    <Card className="border-0 shadow-2xl">
                        <CardContent className="p-12 text-center">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-8 h-8 text-green-600" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-4">Quote Request Received!</h3>
                            <p className="text-gray-600 mb-6">
                                Thank you for your interest in our services. We'll review your project details and 
                                get back to you within 24-48 hours with a detailed quote and next steps.
                            </p>
                            <Button 
                                onClick={() => setSubmitted(false)}
                                variant="outline"
                                className="border-sage-600 text-sage-600 hover:bg-sage-50"
                            >
                                Submit Another Quote
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>
        );
    }

    return (
        <section id="quote" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Get Your Free Quote
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        Ready to bring your architectural vision to life? Share your project details and 
                        we'll provide a comprehensive quote tailored to your needs.
                    </p>
                </div>

                <Card className="border-0 shadow-2xl">
                    <CardHeader className="pb-6">
                        <CardTitle className="text-2xl text-center">Project Information</CardTitle>
                    </CardHeader>
                    <CardContent className="p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="client_name">Full Name *</Label>
                                    <Input
                                        id="client_name"
                                        value={formData.client_name}
                                        onChange={(e) => handleInputChange("client_name", e.target.value)}
                                        required
                                        placeholder="Your full name"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email Address *</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => handleInputChange("email", e.target.value)}
                                        required
                                        placeholder="your.email@example.com"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Phone Number</Label>
                                    <Input
                                        id="phone"
                                        value={formData.phone}
                                        onChange={(e) => handleInputChange("phone", e.target.value)}
                                        placeholder="(604) 123-4567"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="location">Project Location</Label>
                                    <Input
                                        id="location"
                                        value={formData.location}
                                        onChange={(e) => handleInputChange("location", e.target.value)}
                                        placeholder="Surrey, BC"
 