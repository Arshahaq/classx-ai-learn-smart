import { Link } from "react-router-dom";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="container py-12 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-display text-2xl font-bold">CLASS<span className="text-gradient">x</span></h3>
          <p className="text-muted-foreground mt-2 text-sm">Define the Future of learning.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Mail className="w-4 h-4" /> hello@classx.ai
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Follow</h4>
          <div className="flex gap-3 text-muted-foreground">
            <a href="#" className="hover:text-foreground"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="hover:text-foreground"><Github className="w-5 h-5" /></a>
            <a href="#" className="hover:text-foreground"><Linkedin className="w-5 h-5" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} CLASSx — Define the Future. All rights reserved.
      </div>
    </footer>
  );
}
