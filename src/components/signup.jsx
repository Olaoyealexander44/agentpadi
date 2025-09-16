import React from "react";
import { Link } from "react-router-dom";

export default function CreateAccount() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#F7FAFC] to-[#EDF2F7] py-8">
            {/* Top brand bar */}
            <header className="max-w-6xl w-[92%] mx-auto flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src="/images/Logo.svg" alt="Agent Paddi" className="w-12 h-12" />
                    <div className="leading-tight">
                        <p className="text-sm text-gray-500">Welcome to</p>
                        <p className="text-xl md:text-2xl font-extrabold text-[#001119]">
                            Agent<span className="text-[#4DAA57]">Paddi</span>
                        </p>
                    </div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-sm">
                    <span className="text-gray-600">Already have an account?</span>
                    <Link to="/signIn" className="text-[#4DAA57] font-semibold hover:underline">Sign in</Link>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-6xl w-[92%] mx-auto mt-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
                    {/* Left: Illustration & copy */}
                    <section className="hidden md:flex flex-col justify-center rounded-2xl bg-[#001119] text-white p-8 relative overflow-hidden">
                        <img src="/images/landpage.svg" alt="Welcome" className="absolute inset-0 w-full h-full object-cover opacity-10" />
                        <div className="relative">
                            <h2 className="text-3xl font-bold mb-3">Create your account</h2>
                            <p className="text-white/80 mb-6">
                                Join a community of smart renters and agents. Find, list, and manage
                                properties with ease on Agent Paddi.
                            </p>
                            <ul className="space-y-3 text-white/90">
                                <li className="flex items-start gap-3">
                                    <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#4DAA57]" />
                                    Personalized property recommendations
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#4DAA57]" />
                                    Secure account and privacy controls
                                </li>
                                <li className="flex items-start gap-3">
                                    <span className="mt-1 inline-block w-2 h-2 rounded-full bg-[#4DAA57]" />
                                    Save favorites and compare listings
                                </li>
                            </ul>
                        </div>
                    </section>

                    {/* Right: Form card */}
                    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
                        <h3 className="text-2xl font-bold text-[#001119]">Get started</h3>
                        <p className="text-gray-600 mt-1">It only takes a minute.</p>

                        <form className="mt-6 space-y-5">
                            {/* Name fields */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="flex flex-col">
                                    <label htmlFor="firstname" className="text-sm text-gray-700 font-medium">First name</label>
                                    <input
                                        type="text"
                                        id="firstname"
                                        name="firstname"
                                        placeholder="John"
                                        className="mt-2 p-3 rounded-lg border border-gray-300 focus:border-[#4DAA57] focus:ring-2 focus:ring-[#4DAA57]/20 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col">
                                    <label htmlFor="lastname" className="text-sm text-gray-700 font-medium">Last name</label>
                                    <input
                                        type="text"
                                        id="lastname"
                                        name="lastname"
                                        placeholder="Doe"
                                        className="mt-2 p-3 rounded-lg border border-gray-300 focus:border-[#4DAA57] focus:ring-2 focus:ring-[#4DAA57]/20 outline-none"
                                    />
                                </div>
                            </div>

                            {/* Email fields */}
                            <div className="flex flex-col">
                                <label htmlFor="email" className="text-sm text-gray-700 font-medium">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="example@mail.com"
                                    className="mt-2 p-3 rounded-lg border border-gray-300 focus:border-[#4DAA57] focus:ring-2 focus:ring-[#4DAA57]/20 outline-none"
                                />
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="confirm-email" className="text-sm text-gray-700 font-medium">Confirm Email</label>
                                <input
                                    type="email"
                                    id="confirm-email"
                                    name="confirm-email"
                                    placeholder="example@mail.com"
                                    className="mt-2 p-3 rounded-lg border border-gray-300 focus:border-[#4DAA57] focus:ring-2 focus:ring-[#4DAA57]/20 outline-none"
                                />
                            </div>

                            {/* Agreement */}
                            <div className="flex items-start gap-3">
                                <input id="agreement" type="checkbox" name="agreement" className="mt-1 w-4 h-4 border-gray-300 rounded" />
                                <label htmlFor="agreement" className="text-sm text-gray-700">
                                    I agree to the
                                    <button type="button" className="mx-1 text-[#FFC73C] underline">Terms of Service</button>
                                    and
                                    <button type="button" className="ml-1 text-[#FFC73C] underline">Privacy Policy</button>
                                </label>
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                className="w-full bg-[#4DAA57] hover:bg-[#3c8a45] text-white font-semibold rounded-lg py-3 transition"
                            >
                                Create account
                            </button>

                            {/* Divider */}
                            <div className="relative text-center py-2">
                                <span className="relative z-10 bg-white px-3 text-xs text-gray-500">or continue with</span>
                                <span className="absolute left-0 right-0 top-1/2 h-px bg-gray-200 -z-0" />
                            </div>

                            {/* Social */}
                            <div className="flex items-center justify-center gap-4">
                                <a href="/auth/google" className="p-2 rounded-md border border-gray-200 hover:bg-gray-50" aria-label="Continue with Google">
                                    <img src="/images/google icon.png" alt="Google" className="w-6 h-6" />
                                </a>
                                <a href="/auth/facebook" className="p-2 rounded-md border border-gray-200 hover:bg-gray-50" aria-label="Continue with Facebook">
                                    <img src="/images/facebook icon.png" alt="Facebook" className="w-6 h-6" />
                                </a>
                                <a href="/auth/twitter" className="p-2 rounded-md border border-gray-200 hover:bg-gray-50" aria-label="Continue with Twitter">
                                    <img src="/images/twitter icon.png" alt="Twitter" className="w-6 h-6" />
                                </a>
                            </div>

                            {/* Sign in link (mobile) */}
                            <p className="sm:hidden text-center text-sm text-gray-600">
                                Already have an account?{' '}
                                <Link to="/signIn" className="text-[#4DAA57] font-semibold hover:underline">Sign in</Link>
                            </p>
                        </form>
                    </section>
                </div>
            </main>
        </div>
    );
}
