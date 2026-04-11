import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import {
  featuresData,
  howItWorksData,
  statsData,
  testimonialsData,
} from "@/Data/landing";
import HeroSection from "@/components/hero";
import Link from "next/link";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <HeroSection />

      {/* Stats Section */}
      <section className="py-20 bg-blue-50">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {statsData.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="mb-2 text-4xl font-bold text-blue-600">
                  {stat.value}
                </div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container px-4 mx-auto">
          <h2 className="mb-12 text-3xl font-bold text-center">
            Everything you need to manage your finances
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuresData.map((feature, index) => (
              <Card className="p-6" key={index}>
                <CardContent className="pt-4 space-y-4">
                  <div className="text-4xl">{feature.icon}</div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-blue-50">
        <div className="container px-4 mx-auto">
          <h2 className="mb-16 text-3xl font-bold text-center">How It Works</h2>
          <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
            {howItWorksData.map((step, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full">
                  {step.icon}
                </div>
                <h3 className="mb-4 text-xl font-semibold">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20">
        <div className="container px-4 mx-auto">
          <h2 className="mb-16 text-3xl font-bold text-center">
            What Our Users Say
          </h2>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="pt-4">
                  <div className="flex items-center mb-4">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      width={40}
                      height={40}
                      className="rounded-full"
                    />
                    <div className="ml-4">
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600">{testimonial.quote}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-4 text-3xl font-bold text-white">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="max-w-2xl mx-auto mb-8 text-blue-100">
            Join thousands of users who are already managing their finances smarter with Welth
          </p>
          <Link href="/dashboard">
            <Button
              size="lg"
              className="text-blue-600 bg-white hover:bg-blue-50 animate-bounce"
            >
              Start Free Trial
            </Button>
          </Link>
        </div>
      </section>

      {/* Stocks Section */}
     <section className="py-20 bg-gradient-to-b from-gray-100 to-white">
  <div className="container px-4 mx-auto">
    <h2 className="mb-4 text-4xl font-bold text-center">📈 Top Stocks</h2>
    <p className="mb-10 text-center text-gray-500">
      Track and explore popular stocks across global markets
    </p>

    {/* Market Summary */}
    <div className="grid grid-cols-2 gap-4 mb-10 text-center md:grid-cols-4">
      <div className="p-4 bg-white shadow rounded-xl">
        <p className="text-gray-500">Market Trend</p>
        <p className="font-bold text-green-600">Bullish 📈</p>
      </div>
      <div className="p-4 bg-white shadow rounded-xl">
        <p className="text-gray-500">Top Gainer</p>
        <p className="font-bold text-green-600">Tesla +5.2%</p>
      </div>
      <div className="p-4 bg-white shadow rounded-xl">
        <p className="text-gray-500">Top Loser</p>
        <p className="font-bold text-red-500">Paytm -2.1%</p>
      </div>
      <div className="p-4 bg-white shadow rounded-xl">
        <p className="text-gray-500">Market Status</p>
        <p className="font-bold text-blue-600">Open 🟢</p>
      </div>
    </div>

    {/* Stock Grid */}
    <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
      {[
        { name: "Apple", price: 180, change: "+1.2%" },
        { name: "Google", price: 140, change: "-0.5%" },
        { name: "Amazon", price: 130, change: "+0.8%" },
        { name: "Microsoft", price: 320, change: "+1.5%" },
        { name: "Tesla", price: 250, change: "+5.2%" },
        { name: "Meta", price: 300, change: "+2.3%" },
        { name: "Netflix", price: 400, change: "-1.1%" },
        { name: "Nvidia", price: 500, change: "+3.7%" },

        { name: "Reliance", price: 2800, change: "+0.9%" },
        { name: "TCS", price: 3500, change: "+1.1%" },
        { name: "Infosys", price: 1500, change: "-0.4%" },
        { name: "HDFC Bank", price: 1600, change: "+0.6%" },
        { name: "ICICI Bank", price: 950, change: "+0.7%" },
        { name: "Wipro", price: 450, change: "-0.8%" },
        { name: "SBI", price: 600, change: "+1.0%" },
        { name: "ITC", price: 450, change: "+0.3%" }
      ].map((stock, index) => (
        <Card
          key={index}
          className="p-4 text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
        >
          <CardContent>
            <h3 className="text-lg font-semibold">{stock.name}</h3>

            <p className="text-2xl font-bold text-blue-600">
              ₹{stock.price}
            </p>

            <p
              className={`mb-3 font-medium ${
                stock.change.includes("+")
                  ? "text-green-600"
                  : "text-red-500"
              }`}
            >
              {stock.change}
            </p>

            {/* Buttons UI */}
            <div className="flex justify-center gap-2">
              <button className="px-3 py-1 text-white transition bg-green-500 rounded hover:bg-green-600">
                Buy
              </button>

              <button className="px-3 py-1 text-white transition bg-red-500 rounded hover:bg-red-600">
                Sell
              </button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>

    {/* Footer Note */}
    <p className="mt-10 text-sm text-center text-gray-400">
      * Stock prices are for demo purposes only
    </p>
  </div>
</section>

    </div>
  );
};

export default LandingPage;