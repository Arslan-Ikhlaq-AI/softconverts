<?php

namespace App\Enums;

/**
 * What a visitor can ask for. The website lists the same ids in resources/js/data/site.ts.
 */
enum EnquiryService: string
{
    case SystemDesign = 'system-design';
    case Development = 'development';
    case Seo = 'seo';
    case Marketing = 'marketing';
    case NotSure = 'not-sure';

    public function label(): string
    {
        return match ($this) {
            self::SystemDesign => 'System design',
            self::Development => 'Development',
            self::Seo => 'SEO',
            self::Marketing => 'Marketing',
            self::NotSure => 'Not sure yet',
        };
    }
}
