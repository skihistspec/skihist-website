import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, MapPin, Square } from "lucide-react";

export default function Projects() {
    const projects = [
        {
            title: "Modern Surrey Residence",
            location: "Surrey, BC",
            year: "2023",
            area: "3,200 sq ft",
            category: "Residential",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Contemporary family home featuring open-concept living, sustainable design elements, and seamless indoor-outdoor flow."
        },
        {
            title: "Commercial Office Complex",
            location: "Vancouver, BC",
            year: "2023",
            area: "12,000 sq ft",
            category: "Commercial",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Modern office space designed for collaboration and productivity, featuring flexible layouts and energy-efficient systems."
        },
        {
            title: "Heritage Home Renovation",
            location: "White Rock, BC",
            year: "2022",
            area: "2,800 sq ft",
            category: "Renovation",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Careful restoration and modernization of a 1920s heritage home, preserving character while adding contemporary amenities."
        },
        {
            title: "Retail Development",
            location: "Langley, BC",
            year: "2022",
            area: "8,500 sq ft",
            category: "Commercial",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Multi-tenant retail plaza designed for maximum visibility and customer flow, with sustainable building practices."
        },
        {
            title: "Luxury Waterfront Home",
            location: "Richmond, BC",
            year: "2023",
            area: "4,500 sq ft",
            category: "Residential",
            image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Elegant waterfront residence with panoramic views, featuring premium materials and sophisticated design details."
        },
        {
            title: "Mixed-Use Development",
            location: "Burnaby, BC",
            year: "2023",
            area: "25,000 sq ft",
            category: "Mixed-Use",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1200&q=80",
            description: "Innovative mixed-use project combining residential units with ground-floor commercial spaces in a walkable community setting."
        }
    ];

    return (
        <section id="projects" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Featured Projects
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Explore our portfolio of successful architectural projects across British Columbia. 
                        Each project represents our commitment to design excellence and client satisfaction.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <Card key={index} className="group overflow-hidden hover:shadow-2xl transition-all duration-500 border-0 shadow-lg">
                            <div className="relative overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-sage-600">
                                        {project.category}
                                    </span>
                                </div>
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                    <Button variant="secondary" size="sm" className="bg-white/90 backdrop-blur-sm">
                                        <ExternalLink className="w-4 h-4 mr-2" />
                                        View Details
                                    </Button>
                                </div>
                            </div>
                            
                            <CardContent className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                                    {project.description}
                                </p>
                                
                                <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 mb-4">
                                    <div className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {project.location}
                                    </div>
                                    <div className="flex items-center">
                                        <Calendar className="w-3 h-3 mr-1" />
                                        {project.year}
                                    </div>
                                    <div className="flex items-center">
                                        <Square className="w-3 h-3 mr-1" />
                                        {project.area}
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <p className="text-gray-600 mb-6">
                        Ready to start your project? Let's discuss your vision and requirements.
                    </p>
                    <Button 
                        size="lg" 
                        className="bg-sage-600 hover:bg-sage-700 text-white px-8 py-3"
                        onClick={() => {
                            const element = document.getElementById("quote");
                            if (element) element.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        Start Your Project
                    </Button>
                </div>
            </div>
        </section>
    );
}