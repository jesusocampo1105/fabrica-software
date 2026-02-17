import { Injectable } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';

const seoData: Record<string, { title: string; description: string }> = {
  es: {
    title: 'CreamosTuPagina | Desarrollo de Software a la Medida en Colombia',
    description: 'CreamosTuPagina - Empresa de desarrollo de software en Bogotá. Creamos aplicaciones web, apps móviles, software a la medida, cloud y hosting. Cotización gratis.'
  },
  en: {
    title: 'CreamosTuPagina | Custom Software Development in Colombia',
    description: 'CreamosTuPagina - Software development company in Bogotá. We create web apps, mobile apps, custom software, cloud and hosting. Free quote.'
  },
  pt: {
    title: 'CreamosTuPagina | Desenvolvimento de Software Sob Medida na Colômbia',
    description: 'CreamosTuPagina - Empresa de desenvolvimento de software em Bogotá. Criamos aplicações web, apps móveis, software sob medida. Orçamento grátis.'
  },
  fr: {
    title: 'CreamosTuPagina | Développement de Logiciels Sur Mesure en Colombie',
    description: 'CreamosTuPagina - Entreprise de développement de logiciels à Bogotá. Applications web, apps mobiles, logiciels sur mesure. Devis gratuit.'
  },
  de: {
    title: 'CreamosTuPagina | Maßgeschneiderte Softwareentwicklung in Kolumbien',
    description: 'CreamosTuPagina - Softwareentwicklung in Bogotá. Webanwendungen, mobile Apps, maßgeschneiderte Software. Kostenloses Angebot.'
  },
  it: {
    title: 'CreamosTuPagina | Sviluppo Software Su Misura in Colombia',
    description: 'CreamosTuPagina - Azienda di sviluppo software a Bogotá. App web, app mobili, software su misura. Preventivo gratuito.'
  },
  ja: {
    title: 'CreamosTuPagina | コロンビアのカスタムソフトウェア開発',
    description: 'CreamosTuPagina - ボゴタのソフトウェア開発会社。Webアプリ、モバイルアプリ、カスタムソフトウェア。無料見積もり。'
  },
  zh: {
    title: 'CreamosTuPagina | 哥伦比亚定制软件开发',
    description: 'CreamosTuPagina - 波哥大软件开发公司。Web应用、移动应用、定制软件、云服务。免费报价。'
  },
  ko: {
    title: 'CreamosTuPagina | 콜롬비아 맞춤형 소프트웨어 개발',
    description: 'CreamosTuPagina - 보고타 소프트웨어 개발 회사. 웹 앱, 모바일 앱, 맞춤형 소프트웨어. 무료 견적.'
  },
  ru: {
    title: 'CreamosTuPagina | Разработка ПО на заказ в Колумбии',
    description: 'CreamosTuPagina - Компания по разработке ПО в Боготе. Веб-приложения, мобильные приложения, ПО на заказ. Бесплатная оценка.'
  },
  ar: {
    title: 'CreamosTuPagina | تطوير برمجيات مخصصة في كولومبيا',
    description: 'CreamosTuPagina - شركة تطوير برمجيات في بوغوتا. تطبيقات ويب، تطبيقات جوال، برمجيات مخصصة. عرض سعر مجاني.'
  },
  hi: {
    title: 'CreamosTuPagina | कोलंबिया में कस्टम सॉफ्टवेयर विकास',
    description: 'CreamosTuPagina - बोगोटा में सॉफ्टवेयर विकास कंपनी। वेब ऐप्स, मोबाइल ऐप्स, कस्टम सॉफ्टवेयर। मुफ्त कोटेशन।'
  }
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(private titleService: Title, private metaService: Meta) {}

  updateForLanguage(lang: string): void {
    const data = seoData[lang] || seoData['es'];
    this.titleService.setTitle(data.title);
    this.metaService.updateTag({ name: 'description', content: data.description });
    this.metaService.updateTag({ property: 'og:title', content: data.title });
    this.metaService.updateTag({ property: 'og:description', content: data.description });
    this.metaService.updateTag({ name: 'twitter:title', content: data.title });
    this.metaService.updateTag({ name: 'twitter:description', content: data.description });
    document.documentElement.lang = lang;
  }
}
