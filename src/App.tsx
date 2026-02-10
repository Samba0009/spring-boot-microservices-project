import { useState } from "react";
import { cn } from "./utils/cn";

// Types
interface ServiceInfo {
  name: string;
  port: number;
  description: string;
  status: "healthy" | "warning" | "down";
  requests: number;
}

interface CodeExample {
  title: string;
  language: string;
  code: string;
}

type Section = "intro" | "spring-boot" | "microservices" | "architecture" | "code-examples" | "demo";

// Code Examples
const codeExamples: CodeExample[] = [
  {
    title: "Spring Boot Main Application",
    language: "java",
    code: `package com.example.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class DemoApplication {
    public static void main(String[] args) {
        SpringApplication.run(DemoApplication.class, args);
    }
}`,
  },
  {
    title: "REST Controller",
    language: "java",
    code: `package com.example.demo.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {
    
    @GetMapping
    public List<User> getAllUsers() {
        return userService.findAll();
    }
    
    @GetMapping("/{id}")
    public User getUserById(@PathVariable Long id) {
        return userService.findById(id);
    }
    
    @PostMapping
    public User createUser(@RequestBody User user) {
        return userService.save(user);
    }
}`,
  },
  {
    title: "Service Layer",
    language: "java",
    code: `package com.example.demo.service;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class UserService {
    
    private final UserRepository userRepository;
    
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    public List<User> findAll() {
        return userRepository.findAll();
    }
    
    public User findById(Long id) {
        return userRepository.findById(id)
            .orElseThrow(() -> new UserNotFoundException(id));
    }
}`,
  },
  {
    title: "Application Properties",
    language: "yaml",
    code: `spring:
  application:
    name: user-service
  datasource:
    url: jdbc:postgresql://localhost:5432/users
    username: postgres
    password: secret
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: true

server:
  port: 8081

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`,
  },
  {
    title: "Eureka Service Discovery",
    language: "java",
    code: `package com.example.eureka;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.netflix.eureka.server.EnableEurekaServer;

@SpringBootApplication
@EnableEurekaServer
public class EurekaServerApplication {
    public static void main(String[] args) {
        SpringApplication.run(EurekaServerApplication.class, args);
    }
}`,
  },
  {
    title: "Feign Client",
    language: "java",
    code: `package com.example.demo.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import java.util.List;

@FeignClient(name = "order-service")
public interface OrderClient {
    
    @GetMapping("/api/orders/user/\{userId\}")
    List<Order> getOrdersByUserId(@PathVariable("userId") Long userId);
}`,
  },
];

// Mock Microservices Data
const microservices: ServiceInfo[] = [
  { name: "API Gateway", port: 8080, description: "Entry point for all client requests", status: "healthy", requests: 15420 },
  { name: "User Service", port: 8081, description: "Manages user data and authentication", status: "healthy", requests: 8930 },
  { name: "Order Service", port: 8082, description: "Handles order processing", status: "healthy", requests: 6720 },
  { name: "Product Service", port: 8083, description: "Manages product catalog", status: "warning", requests: 4210 },
  { name: "Payment Service", port: 8084, description: "Processes payments securely", status: "healthy", requests: 3890 },
  { name: "Notification Service", port: 8085, description: "Sends email and SMS notifications", status: "healthy", requests: 2100 },
  { name: "Eureka Server", port: 8761, description: "Service discovery registry", status: "healthy", requests: 0 },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<Section>("intro");

  const navItems = [
    { id: "intro" as Section, label: "🏠 Introduction", icon: "🏠" },
    { id: "spring-boot" as Section, label: "🚀 Spring Boot", icon: "🚀" },
    { id: "microservices" as Section, label: "🔄 Microservices", icon: "🔄" },
    { id: "architecture" as Section, label: "🏗️ Architecture", icon: "🏗️" },
    { id: "code-examples" as Section, label: "💻 Code Examples", icon: "💻" },
    { id: "demo" as Section, label: "🎮 Live Demo", icon: "🎮" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-lg shadow-green-500/20">
                <svg className="h-6 w-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Spring Boot & Microservices</h1>
                <p className="text-xs text-slate-400">Complete Developer Guide</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-slate-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Guide Updated 2024
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-slate-800/50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex overflow-x-auto py-2 gap-1 scrollbar-hide">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200",
                  activeSection === item.id
                    ? "bg-green-600 text-white shadow-lg shadow-green-600/25"
                    : "text-slate-300 hover:bg-slate-700/50 hover:text-white"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Introduction Section */}
        {activeSection === "intro" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center space-y-4">
              <h2 className="text-4xl font-bold text-white">
                Welcome to <span className="text-green-400">Spring Boot</span> & Microservices
              </h2>
              <p className="text-xl text-slate-400 max-w-3xl mx-auto">
                A comprehensive guide to building modern, scalable applications using Spring Boot framework and Microservices architecture.
              </p>
            </div>

            {/* Key Concepts Grid */}
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-green-500/30 transition-all duration-300 hover:transform hover:scale-[1.02]">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center mb-4 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Spring Boot</h3>
                <p className="text-slate-400">Build production-ready applications quickly with auto-configuration and convention over configuration.</p>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-blue-500/30 transition-all duration-300 hover:transform hover:scale-[1.02]">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center mb-4 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Microservices</h3>
                <p className="text-slate-400">Decompose applications into small, independent services that can be deployed and scaled independently.</p>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300 hover:transform hover:scale-[1.02]">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center mb-4 shadow-lg">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Cloud Native</h3>
                <p className="text-slate-400">Deploy to the cloud with containerization, orchestration, and auto-scaling capabilities.</p>
              </div>
            </div>

            {/* Quick Start */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 mt-8">
              <h3 className="text-2xl font-bold text-white mb-6">🚀 Quick Start with Spring Boot</h3>
              <div className="bg-slate-900 rounded-xl p-6 font-mono text-sm overflow-x-auto">
                <div className="text-slate-400 mb-2"># Using Spring Initializr (recommended)</div>
                <div className="text-green-400 mb-4">curl https://start.spring.io/starter.tgz \</div>
                <div className="text-blue-400 mb-4">  -d dependencies=web,data-jpa,postgresql,cloud-eureka \</div>
                <div className="text-purple-400 mb-4">  -d baseDir=my-microservice | tar -xzvf -</div>
                <div className="text-slate-400 mt-4"># Or use Maven directly</div>
                <div className="text-yellow-400">mvn spring-boot:run</div>
              </div>
            </div>
          </div>
        )}

        {/* Spring Boot Section */}
        {activeSection === "spring-boot" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">🚀 What is Spring Boot?</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Spring Boot is a framework that makes it easy to create stand-alone, production-grade Spring-based applications. 
                It takes an opinionated view of the Spring platform, so you can get started with minimal configuration.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-xl font-semibold text-green-400 mb-4">✨ Key Features</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Auto-Configuration:</strong> Automatically configures Spring beans based on classpath dependencies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Standalone:</strong> Create applications that run standalone with java -jar</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Embedded Server:</strong> No need to deploy to external application servers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Production Ready:</strong> Built-in metrics, health checks, and externalized configuration</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-xl font-semibold text-blue-400 mb-4">📦 Common Dependencies</h3>
                <div className="space-y-2 font-mono text-sm">
                  <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                    <span className="text-purple-400">spring-boot-starter-web</span>
                    <span className="text-slate-500"> // REST APIs, MVC</span>
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                    <span className="text-purple-400">spring-boot-starter-data-jpa</span>
                    <span className="text-slate-500"> // Database access</span>
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                    <span className="text-purple-400">spring-boot-starter-security</span>
                    <span className="text-slate-500"> // Authentication</span>
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                    <span className="text-purple-400">spring-boot-starter-actuator</span>
                    <span className="text-slate-500"> // Monitoring</span>
                  </div>
                  <div className="bg-slate-900 rounded-lg p-3 text-slate-300">
                    <span className="text-purple-400">spring-cloud-starter-netflix-eureka</span>
                    <span className="text-slate-500"> // Service discovery</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Spring Boot Annotations */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">📝 Important Annotations</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "@SpringBootApplication", desc: "Main entry point, combines @Configuration, @EnableAutoConfiguration, @ComponentScan" },
                  { name: "@RestController", desc: "Marks class as REST controller, combines @Controller and @ResponseBody" },
                  { name: "@Service", desc: "Marks class as service layer component" },
                  { name: "@Repository", desc: "Marks class as DAO/repository component" },
                  { name: "@Autowired", desc: "Injects dependencies automatically" },
                  { name: "@RequestMapping", desc: "Maps HTTP requests to handler methods" },
                  { name: "@GetMapping", desc: "Handles GET requests" },
                  { name: "@PostMapping", desc: "Handles POST requests" },
                  { name: "@PutMapping", desc: "Handles PUT requests" },
                  { name: "@DeleteMapping", desc: "Handles DELETE requests" },
                  { name: "@PathVariable", desc: "Extracts URL template variables" },
                  { name: "@RequestBody", desc: "Binds HTTP request body to parameter" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-900 rounded-xl p-4 border border-slate-700 hover:border-green-500/30 transition-all">
                    <code className="text-green-400 text-sm font-mono">{item.name}</code>
                    <p className="text-slate-400 text-sm mt-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Microservices Section */}
        {activeSection === "microservices" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">🔄 What are Microservices?</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Microservices architecture is an approach to software development where software is composed of small, independent services 
                that communicate over well-defined APIs. Each service is owned by a small team and can be deployed independently.
              </p>
            </div>

            {/* Advantages vs Disadvantages */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-xl font-semibold text-green-400 mb-4">✅ Advantages</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Independent Deployment:</strong> Each service can be deployed without affecting others</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Scalability:</strong> Scale individual services based on demand</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Technology Flexibility:</strong> Use different tech stacks for different services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Fault Isolation:</strong> Failures are contained within individual services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-green-400">✓</span>
                    <span><strong className="text-white">Faster Development:</strong> Small teams can work on services independently</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
                <h3 className="text-xl font-semibold text-red-400 mb-4">⚠️ Challenges</h3>
                <ul className="space-y-3 text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">✗</span>
                    <span><strong className="text-white">Complexity:</strong> Distributed systems are harder to manage</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">✗</span>
                    <span><strong className="text-white">Data Consistency:</strong> Managing transactions across services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">✗</span>
                    <span><strong className="text-white">Network Issues:</strong> Service-to-service communication failures</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">✗</span>
                    <span><strong className="text-white">Testing:</strong> More complex integration testing scenarios</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-400">✗</span>
                    <span><strong className="text-white">Monitoring:</strong> Need distributed tracing and logging</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Microservices Patterns */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">🏗️ Key Microservices Patterns</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Service Discovery", desc: "Services register and discover each other dynamically" },
                  { name: "API Gateway", desc: "Single entry point for all clients" },
                  { name: "Circuit Breaker", desc: "Prevent cascade failures between services" },
                  { name: "Load Balancing", desc: "Distribute traffic across service instances" },
                  { name: "CQRS", desc: "Separate read and write operations" },
                  { name: "Event Sourcing", desc: "Store state changes as a sequence of events" },
                  { name: "Saga Pattern", desc: "Manage distributed transactions" },
                  { name: "Service Mesh", desc: "Infrastructure layer for service communication" },
                  { name: "Distributed Tracing", desc: "Track requests across services" },
                ].map((item, idx) => (
                  <div key={idx} className="bg-slate-900 rounded-xl p-4 border border-slate-700 hover:border-blue-500/30 transition-all">
                    <h4 className="text-white font-semibold mb-2">{item.name}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Architecture Section */}
        {activeSection === "architecture" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">🏗️ Microservices Architecture</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                A typical microservices architecture consists of multiple components working together to provide a scalable, resilient system.
              </p>
            </div>

            {/* Architecture Diagram */}
            <div className="bg-slate-800/50 rounded-2xl p-8 border border-slate-700/50 overflow-x-auto">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">System Architecture Diagram</h3>
              
              <div className="min-w-[800px]">
                {/* Client Layer */}
                <div className="flex justify-center mb-8">
                  <div className="bg-blue-600/20 border-2 border-blue-500 rounded-xl px-6 py-3">
                    <span className="text-blue-400 font-semibold">🌐 Web/Mobile Clients</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center mb-4">
                  <svg className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* API Gateway */}
                <div className="flex justify-center mb-8">
                  <div className="bg-green-600/20 border-2 border-green-500 rounded-xl px-8 py-4">
                    <div className="text-center">
                      <span className="text-green-400 font-bold block">🔷 API Gateway (Port 8080)</span>
                      <span className="text-slate-400 text-sm">Authentication, Routing, Rate Limiting</span>
                    </div>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex justify-center mb-4">
                  <svg className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </div>

                {/* Services */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                  <div className="bg-purple-600/20 border border-purple-500 rounded-lg p-3 text-center">
                    <span className="text-purple-400 font-semibold block">👤 User Service</span>
                    <span className="text-slate-400 text-xs">Port 8081</span>
                  </div>
                  <div className="bg-yellow-600/20 border border-yellow-500 rounded-lg p-3 text-center">
                    <span className="text-yellow-400 font-semibold block">📦 Order Service</span>
                    <span className="text-slate-400 text-xs">Port 8082</span>
                  </div>
                  <div className="bg-red-600/20 border border-red-500 rounded-lg p-3 text-center">
                    <span className="text-red-400 font-semibold block">💳 Payment Service</span>
                    <span className="text-slate-400 text-xs">Port 8084</span>
                  </div>
                  <div className="bg-cyan-600/20 border border-cyan-500 rounded-lg p-3 text-center">
                    <span className="text-cyan-400 font-semibold block">🔔 Notification</span>
                    <span className="text-slate-400 text-xs">Port 8085</span>
                  </div>
                </div>

                {/* Communication Arrows */}
                <div className="flex justify-center gap-8 mb-8">
                  <div className="flex flex-col items-center">
                    <svg className="h-6 w-6 text-slate-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                    </svg>
                    <span className="text-slate-400 text-sm">REST/gRPC</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <svg className="h-6 w-6 text-orange-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="text-slate-400 text-sm">Message Queue</span>
                  </div>
                </div>

                {/* Infrastructure */}
                <div className="grid grid-cols-4 gap-4">
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-center">
                    <span className="text-slate-300 font-semibold block">📚 Eureka Server</span>
                    <span className="text-slate-400 text-xs">Port 8761 - Service Registry</span>
                  </div>
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-center">
                    <span className="text-slate-300 font-semibold block">🗄️ PostgreSQL</span>
                    <span className="text-slate-400 text-xs">Primary Database</span>
                  </div>
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-center">
                    <span className="text-slate-300 font-semibold block">⚡ Redis</span>
                    <span className="text-slate-400 text-xs">Caching Layer</span>
                  </div>
                  <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-3 text-center">
                    <span className="text-slate-300 font-semibold block">📊 Prometheus</span>
                    <span className="text-slate-400 text-xs">Monitoring</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Communication Styles */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-2xl font-bold text-white mb-6">🔗 Communication Patterns</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
                  <h4 className="text-lg font-semibold text-blue-400 mb-3">Synchronous (REST/gRPC)</h4>
                  <p className="text-slate-400 mb-4">Client waits for response before proceeding</p>
                  <div className="bg-slate-800 rounded-lg p-3 font-mono text-sm text-slate-300">
                    GET /api/users/123 HTTP/1.1<br/>
                    Host: user-service:8081<br/>
                    <span className="text-green-400">HTTP/1.1 200 OK</span>
                  </div>
                </div>
                <div className="bg-slate-900 rounded-xl p-5 border border-slate-700">
                  <h4 className="text-lg font-semibold text-green-400 mb-3">Asynchronous (Messaging)</h4>
                  <p className="text-slate-400 mb-4">Services communicate via message brokers</p>
                  <div className="bg-slate-800 rounded-lg p-3 font-mono text-sm text-slate-300">
                    topic: order.created<br/>
                    {"{"}<br/>
                    &nbsp;&nbsp;"orderId": "ORD-001",<br/>
                    &nbsp;&nbsp;"userId": 123<br/>
                    {"}"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Code Examples Section */}
        {activeSection === "code-examples" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">💻 Code Examples</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Learn by example with these practical Spring Boot and Microservices code snippets.
              </p>
            </div>

            <div className="space-y-6">
              {codeExamples.map((example, idx) => (
                <div key={idx} className="bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden">
                  <div className="bg-slate-900/50 px-6 py-4 border-b border-slate-700/50 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-white">{example.title}</h3>
                    <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300 font-mono">
                      {example.language}
                    </span>
                  </div>
                  <div className="p-6 overflow-x-auto">
                    <pre className="font-mono text-sm leading-relaxed">
                      {example.code.split('\n').map((line, lineIdx) => (
                        <div key={lineIdx} className="flex">
                          <span className="text-slate-600 w-8 select-none text-right mr-4">{lineIdx + 1}</span>
                          <code 
                            className={cn(
                              "flex-1",
                              line.includes("package") || line.includes("import") ? "text-purple-400" :
                              line.includes("@") ? "text-yellow-400" :
                              line.includes("public") || line.includes("private") || line.includes("class") ? "text-blue-400" :
                              line.includes("return") ? "text-orange-400" :
                              line.includes("//") ? "text-slate-500 italic" :
                              line.includes('"') ? "text-green-400" :
                              line.match(/^\s*(spring|server|eureka|datasource|jpa)/) ? "text-cyan-400" :
                              "text-slate-300"
                            )}
                          >
                            {line}
                          </code>
                        </div>
                      ))}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Demo Section */}
        {activeSection === "demo" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">🎮 Live Microservices Dashboard</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                This is a simulation of a microservices architecture monitoring dashboard. In production, this would connect to real services via Eureka/Consul.
              </p>
            </div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 text-center">
                <div className="text-3xl font-bold text-green-400">7</div>
                <div className="text-slate-400 text-sm">Total Services</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 text-center">
                <div className="text-3xl font-bold text-blue-400">6</div>
                <div className="text-slate-400 text-sm">Healthy</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 text-center">
                <div className="text-3xl font-bold text-yellow-400">1</div>
                <div className="text-slate-400 text-sm">Warning</div>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-5 border border-slate-700/50 text-center">
                <div className="text-3xl font-bold text-purple-400">41K+</div>
                <div className="text-slate-400 text-sm">Total Requests</div>
              </div>
            </div>

            {/* Services Grid */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-xl font-semibold text-white mb-6">📡 Service Status</h3>
              <div className="space-y-4">
                {microservices.map((service, idx) => (
                  <div 
                    key={idx} 
                    className="bg-slate-900 rounded-xl p-4 border border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-slate-600 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-3 w-3 rounded-full",
                        service.status === "healthy" && "bg-green-500 shadow-lg shadow-green-500/50",
                        service.status === "warning" && "bg-yellow-500 shadow-lg shadow-yellow-500/50 animate-pulse",
                        service.status === "down" && "bg-red-500 shadow-lg shadow-red-500/50"
                      )}></div>
                      <div>
                        <h4 className="text-white font-semibold">{service.name}</h4>
                        <p className="text-slate-400 text-sm">{service.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="text-center">
                        <div className="text-slate-500 text-xs">Port</div>
                        <div className="text-white font-mono">{service.port}</div>
                      </div>
                      {service.requests > 0 && (
                        <div className="text-center">
                          <div className="text-slate-500 text-xs">Requests/min</div>
                          <div className="text-purple-400 font-semibold">{service.requests.toLocaleString()}</div>
                        </div>
                      )}
                      <div className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-400">
                        {service.status === "healthy" ? "✓ Healthy" : service.status === "warning" ? "⚠ Warning" : "✗ Down"}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Architecture Visual */}
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <h3 className="text-xl font-semibold text-white mb-6">🔄 Request Flow Simulation</h3>
              <div className="flex flex-wrap items-center justify-center gap-2 md:gap-4">
                <div className="bg-blue-600/30 border border-blue-500 rounded-lg px-4 py-2 text-blue-400 font-medium text-sm">
                  Client
                </div>
                <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <div className="bg-green-600/30 border border-green-500 rounded-lg px-4 py-2 text-green-400 font-medium text-sm">
                  API Gateway
                </div>
                <svg className="h-6 w-6 text-slate-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <div className="bg-purple-600/30 border border-purple-500 rounded-lg px-4 py-2 text-purple-400 font-medium text-sm">
                  User Service
                </div>
                <svg className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
                <div className="bg-yellow-600/30 border border-yellow-500 rounded-lg px-4 py-2 text-yellow-400 font-medium text-sm">
                  Database
                </div>
              </div>
              <p className="text-center text-slate-500 text-sm mt-4">
                Request flows through the API Gateway to microservices, which communicate with databases and other services
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 bg-slate-900/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-slate-400">
              Spring Boot & Microservices Educational Guide
            </p>
            <p className="text-slate-500 text-sm mt-2">
              Built with React + Tailwind CSS | Learn modern Java development
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
