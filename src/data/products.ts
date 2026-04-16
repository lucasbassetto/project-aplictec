import { type IconType } from "react-icons";

// Material Design — filled variants for a bolder, more polished look
import {
  MdSpa,
  MdBolt,
  MdOpacity,
  MdWaterDrop,
  MdBubbleChart,
  MdGpsFixed,
  MdYard,
  MdScience,
  MdBiotech,
  MdElectricBolt,
  MdFilterDrama,
  MdBlurOn,
  MdForest,
  MdSpeed,
  MdVerifiedUser,
  MdBlender,
} from "react-icons/md";

type IconName =
  | "MdSpa"
  | "MdBolt"
  | "MdOpacity"
  | "MdWaterDrop"
  | "MdBubbleChart"
  | "MdGpsFixed"
  | "MdYard"
  | "MdScience"
  | "MdBiotech"
  | "MdElectricBolt"
  | "MdFilterDrama"
  | "MdBlurOn"
  | "MdForest"
  | "MdSpeed"
  | "MdVerifiedUser"
  | "MdBlender";

const ICON_MAP: Record<IconName, IconType> = {
  MdSpa,
  MdBolt,
  MdOpacity,
  MdWaterDrop,
  MdBubbleChart,
  MdGpsFixed,
  MdYard,
  MdScience,
  MdBiotech,
  MdElectricBolt,
  MdFilterDrama,
  MdBlurOn,
  MdForest,
  MdSpeed,
  MdVerifiedUser,
  MdBlender,
};

/** Resolves a string icon name to the corresponding React Icon component. */
export function getIcon(name: string): IconType {
  return ICON_MAP[name as IconName] ?? MdSpa;
}

export interface ProductCharacteristic {
  readonly icon: string;
  readonly label: string;
}

export interface ProductDosagem {
  readonly altas: string;
  readonly baixas: string | null;
}

export interface ProductDetails {
  readonly descricao: string;
  readonly recomendacoes: string;
  readonly dosagem: ProductDosagem | null;
  readonly caracteristicas: readonly ProductCharacteristic[];
}

export interface Product {
  readonly slug: string;
  readonly name: string;
  readonly image: string;
  readonly category: string;
  readonly description: string;
  readonly details: ProductDetails;
}

export const categories: readonly string[] = [
  "Todos",
  "Adjuvantes",
  "Fertilizantes Foliares",
  "Especiais",
] as const;

export const products: readonly Product[] = [
  {
    slug: "essencial",
    name: "APLIC TEC ESSENCIAL",
    image: "/images/ESSENCIAL.png",
    category: "Fertilizantes Foliares",
    description:
      "Produto com 5% de D-limoneno + 1% de óleo essencial de Citronela.",
    details: {
      descricao:
        "Produto com 5% de D-limoneno + 1% de óleo essencial de Citronela. Desenvolvido para auxiliar na substituição de óleos minerais e vegetais nas caldas de pulverização agrícola.",
      recomendacoes:
        "Desenvolvido para aplicação em todas as culturas, o Aplic Tec Essencial pode ser adicionada junto a herbicidas, inseticidas, fungicidas, acaricidas e biológicos.",
      dosagem: {
        altas: "100 a 200 mL para cada 100 Litros de água",
        baixas: "100 a 200 mL por Hectare",
      },
      caracteristicas: [
        { icon: "MdSpa", label: "Diluidor natural" },
        { icon: "MdBolt", label: "Potencializador de absorção" },
        { icon: "MdOpacity", label: "Solúvel em água" },
        { icon: "MdFilterDrama", label: "Anti-evaporante" },
        { icon: "MdBubbleChart", label: "Redutor de espuma" },
        { icon: "MdGpsFixed", label: "Redutor de deriva" },
        { icon: "MdYard", label: "Adesividade, espalhamento e molhabilidade foliar" },
      ],
    },
  },
  {
    slug: "redutor",
    name: "APLIC TEC REDUTOR",
    image: "/images/REDUTOR.png",
    category: "Adjuvantes",
    description:
      "Recomendado para a aplicação com herbicidas e biológicos.",
    details: {
      descricao:
        "Desenvolvido para aplicação junto com defensivos que necessitam de um pH de calda ácido para um bom desempenho.",
      recomendacoes:
        "Recomendado para a aplicação com herbicidas e biológicos.",
      dosagem: {
        altas: "Adicionar 50 a 100 ml para cada 100 litros de água",
        baixas: null,
      },
      caracteristicas: [
        { icon: "MdScience", label: "Redutor de pH" },
        { icon: "MdBolt", label: "Potencializador de absorção" },
        { icon: "MdOpacity", label: "Solúvel em água" },
        { icon: "MdElectricBolt", label: "Redução de condutividade" },
        { icon: "MdBiotech", label: "Compatível com biológicos" },
        { icon: "MdGpsFixed", label: "Redutor de deriva" },
      ],
    },
  },
  {
    slug: "mix",
    name: "APLIC TEC MIX",
    image: "/images/MIX.png",
    category: "Adjuvantes",
    description:
      "Recomendado para a aplicação com fungicidas, inseticidas, acaricidas e biológicos.",
    details: {
      descricao:
        "Apresenta diversas funções para a calda, sendo capaz de estabilizar pH, melhorar a homogeneização, reduzir deriva, entre outros desempenhos essenciais para uma boa aplicação.",
      recomendacoes:
        "Recomendado para a aplicação com fungicidas, inseticidas, acaricidas e biológicos.",
      dosagem: {
        altas: "50 a 150 mL para cada 100 Litros de água",
        baixas: "50 a 150 mL por hectare",
      },
      caracteristicas: [
        { icon: "MdBlurOn", label: "Espalhante adesivo" },
        { icon: "MdBolt", label: "Potencializador de absorção" },
        { icon: "MdOpacity", label: "Solúvel em água" },
        { icon: "MdBubbleChart", label: "Redutor de espuma" },
        { icon: "MdGpsFixed", label: "Redutor de deriva" },
        { icon: "MdBiotech", label: "Compatível com biológicos" },
      ],
    },
  },
  {
    slug: "amplia",
    name: "APLIC TEC AMPLIA",
    image: "/images/AMPLIA.png",
    category: "Adjuvantes",
    description:
      "Adjuvante espalhante que amplia a cobertura da aplicação.",
    details: {
      descricao:
        "Adjuvante espalhante de alta performance para ampliar a cobertura e uniformidade da calda de pulverização nas culturas.",
      recomendacoes:
        "Recomendado para todas as culturas e compatível com herbicidas, fungicidas, inseticidas e acaricidas. Aumenta a eficiência do produto no alvo.",
      dosagem: {
        altas: "100 a 200 mL para cada 100 Litros de água",
        baixas: "100 a 200 mL por Hectare",
      },
      caracteristicas: [
        { icon: "MdBlurOn", label: "Espalhante adesivo" },
        { icon: "MdOpacity", label: "Solúvel em água" },
        { icon: "MdForest", label: "Maior cobertura foliar" },
        { icon: "MdGpsFixed", label: "Redutor de deriva" },
        { icon: "MdBubbleChart", label: "Redutor de espuma" },
      ],
    },
  },
  {
    slug: "espuma",
    name: "APLIC TEC ESPUMA",
    image: "/images/ESPUMA.png",
    category: "Especiais",
    description:
      "Antiespumante de alta performance para tanques de pulverização.",
    details: {
      descricao:
        "Antiespumante de alta performance desenvolvido para eliminar a formação de espuma em tanques de pulverização, garantindo homogeneidade da calda.",
      recomendacoes:
        "Indicado para uso em todas as situações onde há formação excessiva de espuma durante o preparo da calda. Compatível com todos os produtos agrícolas.",
      dosagem: {
        altas: "10 a 30 mL para cada 100 Litros de água",
        baixas: "10 a 30 mL por Hectare",
      },
      caracteristicas: [
        { icon: "MdBubbleChart", label: "Eliminação de espuma" },
        { icon: "MdOpacity", label: "Solúvel em água" },
        { icon: "MdBlender", label: "Calda homogênea" },
        { icon: "MdSpeed", label: "Ação rápida" },
        { icon: "MdVerifiedUser", label: "Proteção do equipamento" },
      ],
    },
  },
] as const;

/** Find a product by its slug. Returns undefined when not found. */
export function findProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
