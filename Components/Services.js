import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { 
    Home, 
    Building2, 
    Hammer, 
    FileText, 
    MapPin, 
    Box,
    CheckCircle 
} from "lucide-react";

export default function Services() {
    const services = [
        {
            icon: Home,
            title: "Residential Design",
            description: "Custom home designs, renovations, and additions tailored to your lifestyle and needs.",
            features: ["Floor Plans", "Elevations", "3D Renderings", "Interior Layouts"]
        },
        {
            icon: Building2,
            title: "Commercial Design",
            description: "Professional commercial spaces designed for functionality and aesthetic appeal.",
            features: ["Office Buildings", "Retail Spaces", "Industrial Design", "Multi-Use Developments"]
        },
        {
            icon: Hammer,
            title: "Renovation Plans",
            description: "Transform existing spaces with detailed renovation and remodeling plans.",
            features: ["Space Planning", "Structural Analysis", "Code Compliance", "Permit Ready"]
        },
        {
            icon: FileText,
            title: "Permit Drawings",
            description: "Complete permit packages prepared to meet all municipal requirements.",
            features: ["Building Permits", "Development Applications", "Zoning Compliance", "Engineering Coordination"]
        },
        {
            icon: MapPin,
            title: "Site Planning",
            description: "Comprehensive site analysis and planning for optimal property utilization.",
            features: ["Site Analysis", "Grading Plans", "Utility Design", "Landscaping Integration"]
        },
        {
            icon: Box,
            title: "3D Modeling",
            description: "Detailed 3D visualizations to help you envision your completed project.",
            features: ["Photorealistic Renders", "Virtual Walkthroughs", "Design Validation", "Client Presentations"]
        }
    ];

    return (
        <section id="services" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Our Services
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        From concept to construction, we provide comprehensive architectural drafting and design services 
                        for residential and commercial projects throughout British Columbia.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg">
                            <CardContent className="p-8">
                                <div className="mb-6">
                                    <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center group-hover:bg-sage-600 transition-colors duration-300 mb-4">
                                        <service.icon className="w-6 h-6 text-sage-600 group-hover:text-white transition-colors duration-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {service.title}
                                    </h3>
                                    <p className="text-gray-600 mb-4">
                                        {service.description}
                                    </p>
                                </div>

                                <ul className="space-y-2">
                                    {service.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                                            <CheckCircle className="w-4 h-4 text-sage-600 mr-2 flex-shrink-0" />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="mt-16 bg-sage-50 rounded-2xl p-8 text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Why Choose Skihist Constructions & Planning?
                    </h3>
                    <div className="grid md:grid-cols-4 gap-6 mt-8">
                        <div>
                            <div className="text-3xl font-bold text-sage-600 mb-2">15+</div>
                            <div className="text-sm text-gray-600">Years of Experience</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-sage-600 mb-2">100%</div>
                            <div className="text-sm text-gray-600">Licensed & Insured</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-sage-600 mb-2">24-48h</div>
                            <div className="text-sm text-gray-600">Initial Response</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold text-sage-600 mb-2">BC</div>
                            <div className="text-sm text-gray-600">Province Wide</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}