"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Upload, FileText, Send, Info } from "lucide-react"

export function EnrollmentFormSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl md:text-4xl mb-4">Формуляр за записване</h2>
            <p className="text-lg text-muted-foreground">
              Моля, попълнете всички полета внимателно. Ще се свържем с вас в рамките на 24 часа.
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-2xl">Данни за записване</CardTitle>
              <p className="text-muted-foreground">Всички полета, отбелязани със *, са задължителни</p>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Student Information */}
              <div>
                <h3 className="font-serif font-semibold text-xl mb-4 flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  Данни за ученика
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentFirstName">Име на ученика *</Label>
                    <Input id="studentFirstName" placeholder="Име" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="studentLastName">Фамилия на ученика *</Label>
                    <Input id="studentLastName" placeholder="Фамилия" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Дата на раждане *</Label>
                    <Input id="birthDate" type="date" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ageGroup">Възрастова група *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Изберете група" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="preschool">Предучилищна (4-6 години)</SelectItem>
                        <SelectItem value="grade1-4">1-4 клас</SelectItem>
                        <SelectItem value="grade5-8">5-8 клас</SelectItem>
                        <SelectItem value="grade9-12">9-12 клас</SelectItem>
                        <SelectItem value="adult">Възрастни</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Parent Information */}
              <div>
                <h3 className="font-serif font-semibold text-xl mb-4">Данни за родителя/настойника</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="parentFirstName">Име на родителя *</Label>
                    <Input id="parentFirstName" placeholder="Вашето име" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parentLastName">Фамилия на родителя *</Label>
                    <Input id="parentLastName" placeholder="Вашата фамилия" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parentEmail">Имейл адрес *</Label>
                    <Input id="parentEmail" type="email" placeholder="your.email@example.com" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="parentPhone">Телефон *</Label>
                    <Input id="parentPhone" type="tel" placeholder="+357 XXX XXX" required />
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <Label htmlFor="address">Адрес</Label>
                  <Textarea id="address" placeholder="Пълен адрес в Кипър" className="min-h-[80px]" />
                </div>
              </div>

              {/* Language Background */}
              <div>
                <h3 className="font-serif font-semibold text-xl mb-4">Езикова подготовка</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bulgarianLevel">Ниво на български език</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Изберете ниво" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="native">Роден говорител</SelectItem>
                        <SelectItem value="advanced">Напреднало</SelectItem>
                        <SelectItem value="intermediate">Средно</SelectItem>
                        <SelectItem value="beginner">Начинаещ</SelectItem>
                        <SelectItem value="none">Без познания</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="previousEducation">Предишно образование на български</Label>
                    <Textarea
                      id="previousEducation"
                      placeholder="Опишете предишния опит с българското образование (ако има такъв)"
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </div>

              {/* Document Upload */}
              <div>
                <h3 className="font-serif font-semibold text-xl mb-4 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Необходими документи
                </h3>
                <div className="space-y-4">
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-2">Качете документите тук</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Поддържани формати: PDF, JPG, PNG (макс. 5MB на файл)
                    </p>
                    <Button variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Избери файлове
                    </Button>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p className="font-medium mb-2">Необходими документи:</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Копие от свидетелство за раждане</li>
                      <li>Копие от паспорт или лична карта</li>
                      <li>Медицинска справка (за деца под 12 години)</li>
                      <li>Академична справка (ако има предишно образование)</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <h3 className="font-serif font-semibold text-xl mb-4">Допълнителна информация</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="specialNeeds">Специални нужди или алергии</Label>
                    <Textarea
                      id="specialNeeds"
                      placeholder="Моля, опишете всякакви специални нужди, алергии или медицински състояния"
                      className="min-h-[80px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expectations">Очаквания от обучението</Label>
                    <Textarea
                      id="expectations"
                      placeholder="Какви са вашите очаквания от обучението в нашето училище?"
                      className="min-h-[80px]"
                    />
                  </div>
                </div>
              </div>

              {/* Terms and Conditions */}
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox id="terms" />
                  <Label htmlFor="terms" className="text-sm leading-relaxed">
                    Съгласявам се с{" "}
                    <a href="#" className="text-primary hover:underline">
                      правилата и условията
                    </a>{" "}
                    на училището и потвърждавам, че предоставената информация е вярна.
                  </Label>
                </div>
                <div className="flex items-start space-x-2">
                  <Checkbox id="newsletter" />
                  <Label htmlFor="newsletter" className="text-sm">
                    Желая да получавам новини и информация за дейностите на училището
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="text-center pt-6">
                <Button size="lg" className="px-12">
                  <Send className="h-4 w-4 mr-2" />
                  Изпрати заявка за записване
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  След изпращане на формуляра ще получите потвърждение на имейла си
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
