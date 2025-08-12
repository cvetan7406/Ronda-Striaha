"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, Send } from "lucide-react"

export function EnrollmentFormSection() {
  const [formData, setFormData] = useState({
    childName: "",
    childAge: "",
    childBirthDate: "",
    parentName: "",
    parentEmail: "",
    parentPhone: "",
    address: "",
    previousEducation: "",
    bulgarianLevel: "",
    additionalInfo: "",
    agreeTerms: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Enrollment form submitted:", formData)
  }

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Enrollment Form */}
          <div className="lg:col-span-2">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-2xl text-primary">Формуляр за записване</CardTitle>
                <p className="text-muted-foreground">
                  Моля, попълнете всички задължителни полета за записване на вашето дете
                </p>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Child Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary">Информация за детето</h3>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="childName">Име на детето *</Label>
                        <Input
                          id="childName"
                          value={formData.childName}
                          onChange={(e) => handleChange("childName", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="childAge">Възраст *</Label>
                        <Select onValueChange={(value) => handleChange("childAge", value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Изберете възраст" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="4">4 години</SelectItem>
                            <SelectItem value="5">5 години</SelectItem>
                            <SelectItem value="6">6 години</SelectItem>
                            <SelectItem value="7">7 години</SelectItem>
                            <SelectItem value="8">8 години</SelectItem>
                            <SelectItem value="9">9 години</SelectItem>
                            <SelectItem value="10">10 години</SelectItem>
                            <SelectItem value="11">11 години</SelectItem>
                            <SelectItem value="12">12 години</SelectItem>
                            <SelectItem value="13">13 години</SelectItem>
                            <SelectItem value="14">14 години</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="childBirthDate">Дата на раждане *</Label>
                      <Input
                        id="childBirthDate"
                        type="date"
                        value={formData.childBirthDate}
                        onChange={(e) => handleChange("childBirthDate", e.target.value)}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bulgarianLevel">Ниво на български език</Label>
                      <Select onValueChange={(value) => handleChange("bulgarianLevel", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Изберете ниво" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Начинаещ</SelectItem>
                          <SelectItem value="elementary">Елементарно</SelectItem>
                          <SelectItem value="intermediate">Средно</SelectItem>
                          <SelectItem value="advanced">Напреднало</SelectItem>
                          <SelectItem value="native">Роден говорител</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Parent Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary">Информация за родителя</h3>

                    <div className="space-y-2">
                      <Label htmlFor="parentName">Име на родителя *</Label>
                      <Input
                        id="parentName"
                        value={formData.parentName}
                        onChange={(e) => handleChange("parentName", e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="parentEmail">Имейл *</Label>
                        <Input
                          id="parentEmail"
                          type="email"
                          value={formData.parentEmail}
                          onChange={(e) => handleChange("parentEmail", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="parentPhone">Телефон *</Label>
                        <Input
                          id="parentPhone"
                          value={formData.parentPhone}
                          onChange={(e) => handleChange("parentPhone", e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Адрес</Label>
                      <Textarea
                        id="address"
                        rows={2}
                        value={formData.address}
                        onChange={(e) => handleChange("address", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Additional Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary">Допълнителна информация</h3>

                    <div className="space-y-2">
                      <Label htmlFor="previousEducation">Предишно образование на български</Label>
                      <Textarea
                        id="previousEducation"
                        rows={3}
                        placeholder="Опишете предишния опит с българския език..."
                        value={formData.previousEducation}
                        onChange={(e) => handleChange("previousEducation", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additionalInfo">Допълнителни бележки</Label>
                      <Textarea
                        id="additionalInfo"
                        rows={3}
                        placeholder="Специални нужди, алергии, други важни детайли..."
                        value={formData.additionalInfo}
                        onChange={(e) => handleChange("additionalInfo", e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Document Upload */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-primary">Документи</h3>
                    <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
                      <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Качете копие от документ за самоличност на детето
                      </p>
                      <Button variant="outline" type="button">
                        Изберете файл
                      </Button>
                    </div>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="agreeTerms"
                      checked={formData.agreeTerms}
                      onCheckedChange={(checked) => handleChange("agreeTerms", checked as boolean)}
                    />
                    <Label htmlFor="agreeTerms" className="text-sm">
                      Съгласен/на съм с условията за записване и обработка на лични данни *
                    </Label>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90"
                    disabled={!formData.agreeTerms}
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Изпрати заявка за записване
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Information */}
          <div className="space-y-6">
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Информация за записването</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-primary mb-2">Такси</h4>
                  <p className="text-sm text-muted-foreground">
                    Месечна такса: 50 евро
                    <br />
                    Еднократна такса за записване: 25 евро
                    <br />
                    Включва всички учебни материали
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Необходими документи</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Копие от документ за самоличност</li>
                    <li>• Медицинска справка (при необходимост)</li>
                    <li>• Снимка на детето</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-2">Срокове</h4>
                  <p className="text-sm text-muted-foreground">
                    Записванията за новата учебна година започват от 1 юни. Местата са ограничени.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="text-xl text-primary">Нужда от помощ?</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Ако имате въпроси относно записването, не се колебайте да се свържете с нас.
                </p>
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
                >
                  Свържете се с нас
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
