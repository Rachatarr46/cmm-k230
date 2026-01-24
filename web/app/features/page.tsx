"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cpu, Brain, Camera, Monitor, Plug, Zap, Wifi, Usb, EthernetPort, MemoryStick, Shield, Activity } from "lucide-react";

export default function FeaturesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      {/* Header Section */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          K230 Features
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Experience cutting-edge performance with the Canmv K230 AI SoC Development Board,
          featuring advanced RISC-V architecture, AI acceleration, and rich multimedia capabilities.
        </p>
      </div>
      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* RISC-V Dual Core Architecture */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-900/30 transition-colors">
                <Cpu className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <CardTitle className="text-xl">RISC-V Dual Core</CardTitle>
            </div>
            <CardDescription>
              High-performance dual-core processor
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <Badge variant="secondary" className="mt-0.5">
                  RISC-V RV64GC
                </Badge>
              </li>
              <li>800MHz clock speed</li>
              <li>64-bit architecture</li>
              <li>Advanced instruction set</li>
            </ul>
          </CardContent>
        </Card>
        {/* AI Acceleration (KPU) */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg group-hover:bg-purple-200 dark:group-hover:bg-purple-900/30 transition-colors">
                <Brain className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <CardTitle className="text-xl">AI Acceleration</CardTitle>
            </div>
            <CardDescription>
              Powerful KPU for AI applications
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li className="flex items-start gap-2">
                <Badge variant="secondary" className="mt-0.5">
                  0.8 TOPS
                </Badge>
              </li>
              <li>NPU (Neural Processing Unit)</li>
              <li>INT8/INT16 operations</li>
              <li>AI framework support</li>
            </ul>
          </CardContent>
        </Card>
        {/* ISP & Video Processing */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                <Monitor className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <CardTitle className="text-xl">ISP & Video</CardTitle>
            </div>
            <CardDescription>Advanced imaging and video processing</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li><Badge variant="secondary" className="mt-0.5">4K@30fps</Badge></li>
              <li>Image Signal Processor</li>
              <li>Real-time video processing</li>
            </ul>
          </CardContent>
        </Card>
        {/* Rich Peripherals */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                <Plug className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <CardTitle className="text-xl">Rich Peripherals</CardTitle>
            </div>
            <CardDescription>Comprehensive connectivity options</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-1 mb-2">
              <Badge variant="outline" className="text-xs">SPI</Badge>
              <Badge variant="outline" className="text-xs">I2C</Badge>
              <Badge variant="outline" className="text-xs">UART</Badge>
              <Badge variant="outline" className="text-xs">GPIO</Badge>
            </div>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li>Multiple communication interfaces</li>
              <li>Expansion headers</li>
            </ul>
          </CardContent>
        </Card>
        {/* Camera Interfaces */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/20 rounded-lg">
                <Camera className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              </div>
              <CardTitle className="text-xl">Camera Interfaces</CardTitle>
            </div>
            <CardDescription>Multiple camera sensor support</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li><Badge variant="secondary" className="mt-0.5">MIPI CSI-2</Badge></li>
              <li>Dual camera support</li>
              <li>Up to 16MP resolution</li>
            </ul>
          </CardContent>
        </Card>
        {/* Low Power Design */}
        <Card className="group hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-100 dark:bg-cyan-900/20 rounded-lg">
                <Zap className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
              </div>
              <CardTitle className="text-xl">Low Power Design</CardTitle>
            </div>
            <CardDescription>Energy-efficient operation</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li><Badge variant="secondary" className="mt-0.5">Dynamic Frequency Scaling</Badge></li>
              <li>Multiple power modes</li>
              <li>Advanced power management</li>
            </ul>
          </CardContent>
        </Card>
      </div>
      {/* Extended Features */}
      <div className="bg-gray-50 dark:bg-gray-900/20 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 text-center">Extended Capabilities</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <Wifi className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium">Wireless</span>
          </div>
          <div className="flex items-center gap-2">
            <EthernetPort className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium">Ethernet</span>
          </div>
          <div className="flex items-center gap-2">
            <Usb className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium">USB</span>
          </div>
          <div className="flex items-center gap-2">
            <MemoryStick className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium">Storage</span>
          </div>
        </div>
      </div>
    </div>
  );
}
