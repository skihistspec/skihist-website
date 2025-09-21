import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
    Phone, 
    Mail, 
    MapPin, 
    Clock, 
    ExternalLink,
    MessageCircle,
    Calendar
} from "lucide-react";

export default function Contact() {
    const contactInfo = [
        {
            icon: Phone,
            title: "Phone",
            details: "(604) 555-0123",
            action: "tel:+16045550123",
            actionText: "Call Now"
        },
        {
            icon: Mail,
            title: "Email",
            details: "info@skihist.ca",
            action: "mailto:info@skihist.ca",
            actionText: "Send Email"
        },
        {
            icon: MapPin,
            title: "Office Location",
            details: "Surrey, BC, Canada",
            action: "https://maps.google.com/?q=Surrey,BC,Canada",
            actionText: "Get Directions"
        },
        {
            icon: Clock,
            title: "Business Hours",
            details: "Mon-Fri: 8:00 AM - 6:00 PM\nSat: 9:00 AM - 4:00 PM",
            action: null,
            actionText: null
        }
    ];

    return (
        <section id="contact" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Contact Us
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Ready to start your architectural project? Get in touch with our team today 
                        for a consultation and discover how we can bring your vision to life.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Contact Information */}
                    <div>
                        <div className="grid sm:grid-cols-2 gap-6 mb-8">
                            {contactInfo.map((info, index) => (
                                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-10 h-10 bg-sage-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                                <info.icon className="w-5 h-5 text-sage-600" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-gray-900 mb-2">
                                                    {info.title}
                                                </h3>
                                                <p className="text-gray-600 text-sm mb-3 whitespace-pre-line">
                                                    {info.details}
                                                </p>
                                                {info.action && (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        asChild
                                                        className="text-sage-600 border-sage-600 hover:bg-sage-50"
                                                    >
                                                        <a
                                                            href={info.action}
                                                            target={info.action.startsWith('http') ? '_blank' : '_self'}
                                                            rel={info.action.startsWith('http') ? 'noopener noreferrer' : ''}
                                                        >
                                                            <ExternalLink className="w-3 h-3 mr-2" />
                                                            {info.actionText}
                                                        </a>
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        {/* Quick Actions */}
                        <Card className="border-0 shadow-lg bg-sage-50">
                            <CardContent className="p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    Quick Actions
                                </h3>
                                <div className="space-y-3">
                                    <Button
                                        className="w-full justify-start bg-sage-600 hover:bg-sage-700 text-white"
                                        onClick={() => {
                                            const element = document.getElementById("quote");
                                            if (element) element.scrollIntoView({ behavior: "smooth" });
                                        }}
                                    >
                                        <MessageCircle className="w-4 h-4 mr-2" />
                                        Request a Quote
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start border-sage-600 text-sage-600 hover:bg-sage-50"
                                        asChild
                                    >
                                        <a href="tel:+16045550123">
                                            <Phone className="w-4 h-4 mr-2" />
                                            Schedule a Call
                                        </a>
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="w-full justify-start border-sage-600 text-sage-600 hover:bg-sage-50"
                                        asChild
                                    >
                                        <a href="mailto:info@skihist.ca?subject=Project Consultation">
                                            <Calendar className="w-4 h-4 mr-2" />
                                            Book Consultation
                                        </a>
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Service Areas & Additional Info */}
                    <div className="space-y-8">
                        <Card className="border-0 shadow-lg">
                            <CardContent className="p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    Service Areas
                                </h3>
                                <p className="text-gray-600 mb-4">
                                    We proudly serve clients throughout British Columbia, with primary focus on:
                                </p>
                                <div className="grid sm:grid-cols-2 gap-2 text-sm text-gray-600">
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        Surrey & South Surrey
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        Vancouver & Richmond
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        Burnaby & New Westminster
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        White Rock & Delta
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        Langley & Abbotsford
                                    </div>
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-2 text-sage-600" />
                                        Coquitlam & Port Coquitlam
                                    </div>
                                </div>
                                <p className="text-sm text-gray-500 mt-4">
                                    Projects outside these areas considered on a case-by-case basis.
                                </p>
                            </CardContent>
                        </Card>

                        <Card className="border-0 shadow-lg">
                            <CardContent className="p-8">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    Professional Credentials
                                </h3>
                                <div className="space-y-3 text-sm text-gray-600">
                                    <div className="flex items-start">
                                        <div className="w-2 h-2 bg-sage-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span>Licensed architectural drafting professional</span>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-2 h-2 bg-sage-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span>Fully insured and bonded</span>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-2 h-2 bg-sage-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span>Member of Professional Building Designers Association</span>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-2 h-2 bg-sage-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                        <span>15+ years experience in BC construction industry</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-16 text-center border-t border-gray-200 pt-8">
                    <p className="text-gray-500 text-sm">
                        © 2024 Skihist Constructions & Planning. All rights reserved. | 
                        Licensed Architectural Drafting Services | Surrey, BC, Canada
                    </p>
                </div>
            </div>
        </section>
    );
}