'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Users, Award, Heart, Target } from 'lucide-react';
import Link from 'next/link';

const TeamSection = () => {
  const teamStats = [
    {
      icon: Users,
      value: "50+",
      label: "Professional Team Members",
      color: "text-blue-600"
    },
    {
      icon: Award,
      value: "15+",
      label: "Years of Combined Experience",
      color: "text-amber-600"
    },
    {
      icon: Heart,
      value: "100%",
      label: "Customer Satisfaction",
      color: "text-red-600"
    },
    {
      icon: Target,
      value: "1000+",
      label: "Events Managed",
      color: "text-green-600"
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {/* Left Side - Team Photo */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              {/* Main Team Image */}
              <Image
                src="/team.jpeg"
                alt="Our Professional Valet Team"
                fill
                className="object-cover object-center"
                priority
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              
            </div>

            {/* Decorative element */}
            <motion.div
              className="absolute -z-10 -top-8 -right-8 w-32 h-32 bg-[#EF522D]/20 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.5, 0.3]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Section Label */}
            <motion.p
              className="text-[#EF522D] font-semibold text-lg tracking-widest"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              O U R &nbsp;&nbsp; T E A M
            </motion.p>

            {/* Main Heading */}
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              Meet the <span className="text-[#EF522D]">Professionals</span> Behind Our Success
            </motion.h2>

            {/* Description */}
            <motion.p
              className="text-lg text-slate-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              Our team is the heart of our service. Comprising highly trained, 
              professional valet attendants, each member brings years of experience 
              in hospitality and customer service. We pride ourselves on our commitment 
              to excellence, attention to detail, and unwavering dedication to making 
              every guest feel valued and secure.
            </motion.p>

            <motion.p
              className="text-lg text-slate-600 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              Every team member undergoes rigorous training in vehicle handling, 
              customer relations, and security protocols. We believe that exceptional 
              service starts with exceptional people, and we're proud to have 
              assembled a team that consistently exceeds expectations.
            </motion.p>

            
           

            {/* Call to Action */}
            <motion.div
              className="pt-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
            >
             <Link href="/contact">
             <motion.button
                className="bg-[#EF522D] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#d4441f] transition-all duration-300 shadow-lg hover:shadow-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Join Our Team
              </motion.button>
             </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;

