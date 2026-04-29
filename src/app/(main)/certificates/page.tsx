"use client";

import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, Download, ExternalLink } from "lucide-react";

const sampleCertificates = [
  { id: "1", course: "Python for Beginners", date: "2025-01-15", status: "earned" },
  { id: "2", course: "HTML & CSS Fundamentals", date: "2025-02-20", status: "earned" },
];

export default function CertificatesPage() {
  const { t } = useLocale();

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">{t("certificates.title")}</h1>

      {sampleCertificates.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleCertificates.map((cert) => (
            <Card key={cert.id} className="overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center text-white">
                <Award className="mx-auto h-12 w-12" />
                <h3 className="mt-3 text-lg font-bold">Certificate of Completion</h3>
              </div>
              <CardContent className="space-y-3 text-center">
                <h4 className="font-semibold">{cert.course}</h4>
                <p className="text-sm text-gray-500">Issued: {cert.date}</p>
                <div className="flex justify-center gap-2">
                  <Button size="sm" variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    {t("certificates.download")}
                  </Button>
                  <Button size="sm" variant="ghost" className="gap-2">
                    <ExternalLink className="h-4 w-4" />
                    Share
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Award className="mx-auto h-12 w-12 text-gray-400" />
            <p className="mt-4 text-gray-500">{t("certificates.noCerts")}</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
