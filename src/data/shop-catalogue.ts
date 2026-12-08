import type { Product } from "./departments";
import { schematechByGroup } from "./schematech";
import { doorProducts } from "./doors";
import { windowProducts } from "./windows";

const shopGroupsRaw: { title: string; cover?: string; products: Product[] }[] = [
  {
    "title": "Aluminium profiles",
    "products": [
      {
        "name": "25mm Cill Plate Aluminium/Bright Polished Anodized-Per/m",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "25mm Cill Plate Aluminium/Bright Polished Gold Anodized-Per/M",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "25mm Cill Plate per/m-Aluminium Black",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 95,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION (W) 75MM",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION 105",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION 120",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION 150",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION 75MM",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26 D/LIP MULLION 95",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B ADAPTOR (W)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Frame Head Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Frame Jamb Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Frame Sill Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Sash Head and Sill",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Sash Outer Jamb",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Adaptor Glazing Clip44 Sill Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Adaptor OXXO",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Adaptor Palace M Frame Jamb",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR SHOPFRONT 28 CASEMENT",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR SHOPFRONT 30.5 CASEMENT",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR SHOPFRONT 34 CASEMENT",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR SHOPFRONT 38 CASEMENT",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Adaptor Sidelight",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR W FOR 105 FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR W FOR 120 FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR W FOR 150 FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ADAPTOR W FOR 95 FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Alt Clip44 Astragal T Door Stop",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 16 1.5 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 19 1.6 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 25 1.2 x W70150",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 25 1.6 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 31.8 x 32",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 38 2 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 38 3 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 50 3 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 50 6 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 75 3 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle 76 3 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Equal Angle x 64",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 16mm x 1.6mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 19mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 19mm x 2.4mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 19mm x 4.8mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 20mm x 1.6mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 25mm 3mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 25mm x 1.5mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 38mm x 1.5mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 40mm x 2.5mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 50mm 3mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 75mm x 1.3mm Skirting",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Flat Bar 97mm 2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Rectangular Tube 150mm 50mm 2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Rectangular Tube 18mm 12mm 1.2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Rectangular Tube 76mm 38mm 2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Square Tube 100 x 100 2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Square Tube 20x20x1.5mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Square Tube 30x30x2mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Square Tube 50x50x2mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Square Tube 76x76x2mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Stair Nosing Double Edge Trim Grip",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-nosing.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Stair Nosing Single Edge Trim Grip",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-nosing.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium U Channel 12.7 x W10444 Xx x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium U Channel 15.9 x x1.7x17",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium U Channel 19.2 x x12x12",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium U Channel 21 x 12x12",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium U Channel 80.5 21 x 15x15",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Unequal Angle 15mm x 14mm 1.2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Unequal Angle 25mm 12.5mm 1.5mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Unequal Angle 25mm 12mm 3mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Angle Aluminium Equal 12 1.5 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Angle Aluminium Equal 76 3 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Angle Aluminium Equal 76 6.4 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ANGLE EQUAL 25/25/1.6",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "ANGLE UNEQUAL 50/25/1.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Angled Over-Panel Patch Fitting",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 597,
        "markup": 0
      },
      {
        "name": "ASTRAGAL T WITH WOOLPILE GROOVE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD 4 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD 6 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Bead Dbl Glazing 25mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD DOUBLE GLAZING",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD DOUBLE GLAZING 34",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD DOUBLE GLAZING 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Bead Euro 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD MULTI 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD MULTI 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD MULTI 34",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD MULTI 34 BLACK",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD MULTI 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD SLOPING",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BEAD SQUARE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "CASEMENT FRAME 70 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "CASEMENT FRAME 70 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Channel 255x127x 15x15",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 65mm Stile WPIg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Door",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Door for W 95",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Door for W105",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Door for W120",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Filler R4 Sill",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Glazing",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Pivot Door Head",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Pivot Door Stile",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Adaptor Pivot Frame Jamb",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Astragal T Door Stop",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Astragal Woolpile Groove",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Bead Angle 19mm Gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Bead Bevel",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Bead Double Glazing 33mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Bead Multi 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Bead Square",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Door Stile 65mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Door Stile 65mm WP",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Fixing Lug Sill Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Frame Cover",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Frame Double Glz",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Frame Single Glz",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Sash Adaptor wp",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Sash Double Glz",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 FL Glaze Sash Single Glz",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Flat Back 75mm 26E",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Flat Back 75mm W26E",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Open Back 75mm 26C",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Open Back 75mm W26C",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 105mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 120mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 130mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 150mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 75mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 75mm W26B",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back 95mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Frame Rec Back Door/Windo",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Head Rail Top Guide",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Head/Sill Rail 125mm R5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Head/Sill Rail 150mm R6",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Head/Sill Rail 50mm R7",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Head/Sill Rail 85mm R4",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mid Rail 30mm Glazing Bar",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 105mm W105",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 120mm W120",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 130mm W130",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 150mm H/Duty",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 150mm W150",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 75mm 26",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 75mm 26WP",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 75mm Dbl Rec 26D",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion 95mm W95",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mullion Corner 45 Deg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Pivot Window Frame PW1",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Pivot Window Frame PW2",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Pivot Window Frame PW3",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Sash Euro",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Sash Euro Adaptor",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Sash Window",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 45mm R12",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 45mm W/Pile R3 SP",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 45mm with Lip R12 S",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 60mm R11",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 60mm W/Pile R11W",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 60mm with Lip R11",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 90mm R9",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 90mm W/Pile ROW",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Stile 90mm with Lip R9 SP",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Threshold Boxed",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clipa4 Adaptor Door for W130",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clipa4 Stile 45mm R1",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "COMPENSATING CHANNEL 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "COMPENSATING CHANNEL 86MM 40MM x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "CORNER MULLION",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Cover Strip for Shopfront Frame GSN-SGS",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 417,
        "markup": 0
      },
      {
        "name": "DOORSTILE 90 (R3 90)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "DOUBLE FLUSH GLAZED SASH",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Dusk Insect Screen O/ Frame",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Dusk Insect Screen Sash",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Edge Slider Rectangular Tube- Black 2m",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 742,
        "markup": 0
      },
      {
        "name": "Edge Slider Rectangular Tube- Black 3m",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 1113,
        "markup": 0
      },
      {
        "name": "Edge Slider Rectangular Tube- Chrome 3M",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 939,
        "markup": 0
      },
      {
        "name": "EQUAL ANGLE 38/38/2.0",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUAL ANGLE 50/50/2.0",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Equal Angle Aluminium 25 3 x W70162",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Equal Angle Aluminium 50 2 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Equal Angle Aluminium 50 6 x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUAL LEG 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUALANGLE 16/16/1.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUALLEG FRAME 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUALLEG FRAME 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "EQUALLEG FRAME STD 34",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FAIIU GLAZING ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FG SASH DOUBLE GLAZING 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FG SASH SINGLE GLAZING 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLAT BAR 25/1.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLAT BAR 38/3.0",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLAT BAR 50/2.0",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLAT BAR 75/1.3",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-flat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLUSH GLAZED PANEL FRAME DOUBLE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLUSH GLAZED PANEL FRAME SINGLE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLUSH GLAZED REBATE ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Folding Door Cill",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Folding Door Internal Cill",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "for Clip44 Adaptor Door W150",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frame 34mm Short Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frame 70mm Boxed Sill",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frame Equal Leg C3602",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Glass Fin Sill & Head Rail Covers LVH-SHC",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 23.5,
        "markup": 0
      },
      {
        "name": "GLAZING ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "GLAZING BAR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H ASTRAGAL STANDARD",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H CILL COVER",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H CILL EXTENSION",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H MEETING STILE 60",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H MEETING STILE 90",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER STILE 40",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Heavy Duty Sash",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Adaptor Head Triple Tr 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Cover Threshold Double Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Cover Threshold Triple Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Head Double Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Head Triple Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Jamb",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Jamb Double Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Jamb Triple Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Sill Double Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Frame Sill Triple Track",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Sash Sill and Head Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Fixed OX",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Fixed OXXO",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Meeting HD Female",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Meeting HD Male",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Meeting Male OXXO",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Meeting XHD Female",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Meeting XHD Male",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Ins Scr Sill Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Ins Sem Jamb/Head Rail",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Ins Sem Sash",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "L&W) DOORSTILE 90 (R12 90)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 100 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Mullion 34mm (3604)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 54 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 54 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 54 34",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 54 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Mullion 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 70 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION 70 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Mullion 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Mullion 79mm Coupling",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION STANDARD 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MULLION WITH DRIP 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Astragal",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Astragal Heavy Duty",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Head Cover",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Head Rail Double",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Head Rail Triple",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Jamb Double",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Jamb Triple",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Sill Cover",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Sill Rail Double",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Frame Sill Rail Triple",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Sill Rail Multi Adaptor",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Stile Meeting 39mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Stile Meeting 60mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Stile Meeting 65mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Stile Meeting 90mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER CILL COVER",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER CILL DOUBLE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER CILL TRIPLE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER DOUBLE GLAZING ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER FIXED STILE",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER FIXED STILE OX",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER MEETING STILE ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER WHEEL SASH",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PIVOT DOOR HEAD ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PIVOT DOOR STILE ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R1 DOORSTILE 45",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R11 (W) DOORSTILE 60 (R3 60)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R11 DOORSTILE 60 (R160)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R11SP (L&W) DOORSTILE 60 (R12SP 60)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R12SP (L&W) DOORSTILE 45",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R3 (W) DOORSTILE 45",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R4 HEAD/CILL RAIL 85",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R6 CILL RAIL 150",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R9 DOORSTILE 90 (R190)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Rectangular Tube 100x50x2mm Charcoal",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "RECTANGULAR TUBE 18/12/1.2",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-rect.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SASH HD 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Sash Tubular",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SF44 Stile 60mm Lip R11Sp GenX20",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-stile.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SHOPFRONT SASH",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SINGLE FLUSH GLAZED SASH",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SQUARE TUBE 76/76/2",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sqtube.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Stair Nosing Insert P63",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-nosing.jpg",
        "material": 520,
        "markup": 0
      },
      {
        "name": "STEEL REPLACEMENT FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SUB CILL 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-cill.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Bead 4mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Bead Euro 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Bead Multi 12mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Bead Multi 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Frame 28mm Equal Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Frame 28mm Unequal Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Frame 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Frame 70mm Sidelight",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Mullion 28mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Mullion 28mm Cottg Pane",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Mullion 28mm Weathr Bar",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Mullion 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Mullion 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Sash Euro",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Sash Picture Frame",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Sash Tubular",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Bead 4 & 5mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Bead 6mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Bead Dbl Glz 23mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Bead Euro 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Bead Multi 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Frame 30mm Equal Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Frame 30mm Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Frame 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Frame 70mm Sidelight",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 30mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 30mm Cottg a Pan",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 30mm Cottg Pan",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 30mm Weath Bar",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Mullion 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Sash Euro",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Sash Picture Frame",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Sash Tubular",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Bead Dbl Glz 26mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Bead Multi 13mm New",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Bead Square Std",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Frame 34mm Equal Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Frame 34mm Short Leg",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Frame 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Mullion 34mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Mullion 34mm Cot Pane",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Mullion 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Bead Bevel (3605)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Frame Equal Leg C3602",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Mullion 34mm (3604)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Mullion 36mm (3623)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Mullion 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Mullion 75mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Mullion H/D 90mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Sash 36mm Tubular (3603)",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Bead 3 5mm —",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Bead 7 8mm —",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Bead Multi 13mm gap",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Frame",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Mullion 38mm Weath Bar",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Mullion 54mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Mullion 70mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift38 Sash Euro",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SWING DOOR ADAPTOR",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "THRESHOLD BOXED",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "THRESHOLD SHALLOW",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "TUBULAR SASH 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "TUBULAR SASH 30.5",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "TUBULAR SASH STD 34",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "TUBULAR SASH STD 38",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "U-Channel 12mm (For 8mm Glass)-Aluminium Black 3m",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 300,
        "markup": 0
      },
      {
        "name": "U-Channel 12mm (For 8mm Glass)-Aluminium Bright Polish.",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "U-Channel 12mm(For 8mm Glass) Aluminium Bright-Polish 2m",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "U-Channel 15mm (For 10-12mm Glass)-Aluminium Black 3m",
        "detail": "Catalogue price, before any further mark-up. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 394,
        "markup": 0
      },
      {
        "name": "U-Channel 15mm (For 10-12mm Glass)-Aluminium Bright Polish. ni",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "U-Channel 15mm(For 10-12mm Glass) Aluminium-Bright Polish. 3m",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-uchannel.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Unequal Aluminium Angle 120mm 40mm 2mm x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Unequal Aluminium Angle 50mm 25mm 1.5mm Xx x",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "UNEQUAL ANGLE 31.75/19/3.1",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-angle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "UNEQUALLEG FRAME STD 28",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Vistafold Mullion 108mm",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "WOOLPILE ADAPTOR FOR DOORS",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Y LOUVRE FRAME",
        "detail": "Price to be confirmed. Picture to follow.",
        "image": "/photos/shop-sections.jpg",
        "material": 0,
        "markup": 0
      }
    ],
    "cover": "/photos/shop-sections.jpg"
  },
  {
    "title": "Glasses",
    "products": [
      {
        "name": "10mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 940,
        "markup": 0,
        "sheet": 3923
      },
      {
        "name": "12mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 1180,
        "markup": 0,
        "sheet": 4925
      },
      {
        "name": "3mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 290,
        "markup": 0,
        "sheet": 1210
      },
      {
        "name": "4mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 360,
        "markup": 0,
        "sheet": 1503
      },
      {
        "name": "4mm Obscure Pacific Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-obscure.jpg",
        "material": 450,
        "markup": 0,
        "sheet": 1878
      },
      {
        "name": "5mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 470,
        "markup": 0,
        "sheet": 1962
      },
      {
        "name": "6.38mm Arctic Snow Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-arctic.jpg",
        "material": 860,
        "markup": 0,
        "sheet": 3590
      },
      {
        "name": "6.38mm Clear Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-laminate.jpg",
        "material": 770,
        "markup": 0,
        "sheet": 3214
      },
      {
        "name": "6.38mm Clear LOW E Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-lowe.jpg",
        "material": 1100,
        "markup": 0,
        "sheet": 4591
      },
      {
        "name": "6.38mm Cool Bronze Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-bronze.jpg",
        "material": 920,
        "markup": 0,
        "sheet": 3840
      },
      {
        "name": "6.38mm Cool Grey Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-grey.jpg",
        "material": 880,
        "markup": 0,
        "sheet": 3673
      },
      {
        "name": "6.38mm S10 Grey Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-deepgrey.jpg",
        "material": 980,
        "markup": 0,
        "sheet": 4090
      },
      {
        "name": "6.38mm S10 Silver Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-reflect.jpg",
        "material": 1050,
        "markup": 0,
        "sheet": 4383
      },
      {
        "name": "6.38mm Shadow Lite",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-shadow.jpg",
        "material": 1080,
        "markup": 0,
        "sheet": 4508
      },
      {
        "name": "6.38mm S10 Green Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-s10-green.jpg",
        "material": 1020,
        "markup": 0,
        "sheet": 4257
      },
      {
        "name": "6.38mm S10 Blue Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-s10-blue.jpg",
        "material": 1020,
        "markup": 0,
        "sheet": 4257
      },
      {
        "name": "6.38mm Serene Green Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-green.jpg",
        "material": 900,
        "markup": 0,
        "sheet": 3757
      },
      {
        "name": "6.76mm Deep Grey Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-deepgrey.jpg",
        "material": 1120,
        "markup": 0,
        "sheet": 4675
      },
      {
        "name": "6mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 560,
        "markup": 0,
        "sheet": 2337
      },
      {
        "name": "8.38mm Arctic Snow Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-arctic.jpg",
        "material": 1180,
        "markup": 0,
        "sheet": 4925
      },
      {
        "name": "8.38mm Clear Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-laminate.jpg",
        "material": 1050,
        "markup": 0,
        "sheet": 4383
      },
      {
        "name": "8.38mm Cool Bronze Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-bronze.jpg",
        "material": 1220,
        "markup": 0,
        "sheet": 5092
      },
      {
        "name": "8.38mm Cool Grey Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-grey.jpg",
        "material": 1160,
        "markup": 0,
        "sheet": 4842
      },
      {
        "name": "8mm Clear Float Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 750,
        "markup": 0,
        "sheet": 3130
      },
      {
        "name": "4mm Clear Float Low E",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-lowe.jpg",
        "material": 490,
        "markup": 0,
        "sheet": 2045
      },
      {
        "name": "6mm Low E Float",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-lowe.jpg",
        "material": 760,
        "markup": 0,
        "sheet": 3172
      },
      {
        "name": "6.3mm Low E Laminated",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-lowe.jpg",
        "material": 980,
        "markup": 0,
        "sheet": 4090
      },
      {
        "name": "10.38mm PVB Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-laminate.jpg",
        "material": 1280,
        "markup": 0,
        "sheet": 5343
      },
      {
        "name": "12.38mm PVB Laminated Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-laminate.jpg",
        "material": 1580,
        "markup": 0,
        "sheet": 6595
      },
      {
        "name": "4mm Stippolite Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-stipple.jpg",
        "material": 450,
        "markup": 0,
        "sheet": 1878
      },
      {
        "name": "5mm Stippolite Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-stipple.jpg",
        "material": 590,
        "markup": 0,
        "sheet": 2463
      },
      {
        "name": "6mm Stippolite Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-stipple.jpg",
        "material": 700,
        "markup": 0,
        "sheet": 2922
      },
      {
        "name": "4mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 630,
        "markup": 0,
        "sheet": 2630
      },
      {
        "name": "5mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 820,
        "markup": 0,
        "sheet": 3423
      },
      {
        "name": "6mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 980,
        "markup": 0,
        "sheet": 4090
      },
      {
        "name": "8mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 1310,
        "markup": 0,
        "sheet": 5468
      },
      {
        "name": "10mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 1650,
        "markup": 0,
        "sheet": 6887
      },
      {
        "name": "12mm Toughened Safety Glass",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/shop-glass.jpg",
        "material": 2060,
        "markup": 0,
        "sheet": 8598
      },
      {
        "name": "6.38mm Translucent White PVB",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-white.jpg",
        "material": 860,
        "markup": 0,
        "sheet": 3590
      },
      {
        "name": "Insulated Glass Unit 20mm (4-12-4)",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-igu.jpg",
        "material": 1040,
        "markup": 0,
        "sheet": 4341
      },
      {
        "name": "Insulated Glass Unit 22mm (5-12-5)",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-igu.jpg",
        "material": 1260,
        "markup": 0,
        "sheet": 5259
      },
      {
        "name": "Insulated Glass Unit 24mm (6-12-6)",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-igu.jpg",
        "material": 1460,
        "markup": 0,
        "sheet": 6094
      },
      {
        "name": "Insulated Safety Glass Unit 24.76mm (6.38-12-6.38)",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-igu.jpg",
        "material": 1920,
        "markup": 0,
        "sheet": 8014
      },
      {
        "name": "Insulated Safety Glass Unit 28.76mm (8.38-12-8.38)",
        "detail": "Midrange cut-to-size, excluding VAT. The 2400 × 2000 sheet is the same rate before the 15% cutting allowance.",
        "image": "/photos/glass-igu.jpg",
        "material": 2500,
        "markup": 0,
        "sheet": 10435
      },
      {
        "name": "6mm Georgian Wired Fire Glass",
        "detail": "Fire-rated wired glass. Price to be confirmed. SAGGA wired limit applies: 2.6 m² per pane.",
        "image": "/photos/shop-glass.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "8mm Fire Rated Safety Glass",
        "detail": "Fire-rated safety glass. Price to be confirmed. SAGGA limit 3.4 m² per pane.",
        "image": "/photos/shop-glass.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "11mm Fire Rated Laminated Glass",
        "detail": "Fire-rated laminated glass. Price to be confirmed.",
        "image": "/photos/shop-laminate.jpg",
        "material": 0,
        "markup": 0
      },
    ],
    "cover": "/photos/shop-glass.jpg"
  },
  {
    "title": "Accessories",
    "products": [
      {
        "name": "135° Glass To Glass Clamp- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 122,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Clamp- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 149,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Clamp- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Clamp-Zinc Alloy/Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 216,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Clamp-Zinc Alloy/Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 138,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 492,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 549,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 660,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge-Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 663,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge-Zinc Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 484,
        "markup": 0
      },
      {
        "name": "135° Glass To Glass Hinge-Zinc Chrome Plated.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 392,
        "markup": 0
      },
      {
        "name": "135° Magnetic Seal White 2.2m, 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 309,
        "markup": 0
      },
      {
        "name": "135° Magnetic Seal-Black 2.2m 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 328,
        "markup": 0
      },
      {
        "name": "135° Soft Long Lip Seal 2.2m, 8- 10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Clamp- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 122,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Clamp- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 150,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Clamp- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Clamp-Zinc Alloy/Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 216,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Clamp-Zinc Alloy/Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 138,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 492,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 549,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 660,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge-Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 663,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge-Zinc Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 484,
        "markup": 0
      },
      {
        "name": "180° Glass To Glass Hinge-Zinc Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 392,
        "markup": 0
      },
      {
        "name": "180° Hard Lip Seal 2.2m, 8- 10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "180° Soft Lip Seal 2.2m, 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "180° Soft Lip Seal-Black 2.2m 8- 10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 91,
        "markup": 0
      },
      {
        "name": "180° Soft Long Lip Seal 2.1m, 8- 10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "19mm Through Glass Flange- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 257,
        "markup": 0
      },
      {
        "name": "19mm Through Glass Flange- Stainless Steel Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 176,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange Polished- Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 142,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange Zinc — Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 105,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 163,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange-Brass Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 132,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange-Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 163,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange-Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "19mm Wall Flange-Zinc Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 122,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK (W) 75MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 105MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 105MM ~ A",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 120MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 150MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 75MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26B S/LIP REC BACK 95MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26C S/LIP OPEN BACK 75MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26D DOUBLE REC BACK 75MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "26E S/LIP FLAT BACK (W) 75MM",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "360° Pivot Glass To Wall Hinge- Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 732,
        "markup": 0
      },
      {
        "name": "360° Pivot Glass To Wall Hinge- Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 567,
        "markup": 0
      },
      {
        "name": "500 Fixing Lug",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Roller Nylon With S/S Pin RSW-500-NYL",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 20,
        "markup": 0
      },
      {
        "name": "500 Sash Interlocker",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Sill Baffle Plate",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "500 Sill Extension",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "6 Nail In Anchor 60 Nia06060 x",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1,
        "markup": 0
      },
      {
        "name": "90/180° Magnetic Seal White 2.2m, 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 309,
        "markup": 0
      },
      {
        "name": "90/180° Magnetic Seal-Black 2.2m 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 328,
        "markup": 0
      },
      {
        "name": "90° (U-Clamp) Wall To Glass Single Fix Clamp-Stainless Ste.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 104,
        "markup": 0
      },
      {
        "name": "90° (U-Clamp) Wall To Glass Single Fix Clamp-Zinc Alloy/Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 143,
        "markup": 0
      },
      {
        "name": "90° (U-Clamp) Wall To Glass Single Fix Clamp-Zinc.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 87,
        "markup": 0
      },
      {
        "name": "90° Full Back Hinge Wall- Mounted-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 459,
        "markup": 0
      },
      {
        "name": "90° Full Back Hinge-Wall- Mounted-Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 449,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Clamp- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 122,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Clamp- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 185,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Clamp- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Clamp-Zinc Alloy/Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 216,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Clamp-Zinc Alloy/Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 138,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Hinge- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Hinge-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 660,
        "markup": 0
      },
      {
        "name": "90° Glass To Glass Hinge-Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 663,
        "markup": 0
      },
      {
        "name": "90° Glass To Wall Clamp- Polished Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 94,
        "markup": 0
      },
      {
        "name": "90° Glass To Wall Clamp- Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 155,
        "markup": 0
      },
      {
        "name": "90° Glass To Wall Clamp- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "90° Glass To Wall Clamp-Zinc Alloy/Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 167,
        "markup": 0
      },
      {
        "name": "90° Glass To Wall Clamp-Zinc Alloy/Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 109,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge Wall- Mounted-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 459,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge Wall- Mounted-Polished Stainless",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 367,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge Wall- Mounted-Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 417,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge Wall- Mounted-Zinc Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 382,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge Wall- Mounted-Zinc Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 234,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge-Wall- Mounted-Brass Chrome Plated",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 449,
        "markup": 0
      },
      {
        "name": "90° Half Back Hinge-Wall- Mounted-Stainless Steel Satin",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "90° Soft Lip Seal 2.2m, 8-10mm Clear",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "90° Wall To Glass Clamp",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 166,
        "markup": 0
      },
      {
        "name": "90°(U-Clamp) Wall To Glass Single Fix Clamp-Polished",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 81,
        "markup": 0
      },
      {
        "name": "A Backwedge Solid H4",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 354,
        "markup": 0
      },
      {
        "name": "Add Weather Bar On",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Brushweld for Doors",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 318,
        "markup": 0
      },
      {
        "name": "Aluminium Door Handle Slimline Savi",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 159,
        "markup": 0
      },
      {
        "name": "Aluminium Door Hinge Flush 100X40mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 21.5,
        "markup": 0
      },
      {
        "name": "Aluminium Door Stopper 95mm SGD-PDC",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-stopper.jpg",
        "material": 12.5,
        "markup": 0
      },
      {
        "name": "Aluminium Double Hinged Door",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Double Hinged Door Cottage Pane",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Double Hinged Door — Midrail",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Fixing Lug Universal FXLU",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-lug.jpg",
        "material": 3.5,
        "markup": 0
      },
      {
        "name": "Aluminium Flush Bolt Double Action",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-bolt.jpg",
        "material": 130,
        "markup": 0
      },
      {
        "name": "Aluminium Flush Bolt Single H Action",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-bolt.jpg",
        "material": 105,
        "markup": 0
      },
      {
        "name": "Aluminium Flush Pull Handle FPHO3",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 36,
        "markup": 0
      },
      {
        "name": "Aluminium H-Section 19mm x 21mm 1.2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Heavy Duty Sliding 6 Door Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Double Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 50,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Double Roller PDR12YP",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 50,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Handle CO10A",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 112,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Keep 26mm HCC-PDK26",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 19,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Latch- Steel Housing SDW-PDLSH",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 33,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Door Night Latch Lock",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 117,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door Roller NSAV-PDR018M",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 20,
        "markup": 0
      },
      {
        "name": "Aluminium Profiles",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 3210 CSK RASC3210",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 17,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 3210 Dome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 0.5,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 4810 Countersunk ASC4810",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 0.4,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 4810 Dome RAS4810",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 35,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 4815 Countersunk RASC4815",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 34,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 4815 Dome RAS4815",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 42,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 48x24 CSK ASC4824",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 0.5,
        "markup": 0
      },
      {
        "name": "Aluminium Rivets 48x24 Dome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-rivets.jpg",
        "material": 0.5,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 19mm x 1.2mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 22 2mm 1.22mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 25.5 x 1.25mm W42684 —",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 38.1mm 1.2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 50mm x 1.9mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 76.2mm 1.3mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Round Tube 9.5mm x 1.2mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium SFD Bottom Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 323,
        "markup": 0
      },
      {
        "name": "Aluminium SFD Hinge",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 63,
        "markup": 0
      },
      {
        "name": "Aluminium SFD Pull Handle",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 117,
        "markup": 0
      },
      {
        "name": "Aluminium SFD Top Guide",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 181,
        "markup": 0
      },
      {
        "name": "Aluminium Shopfront Butterfly Handle",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 285,
        "markup": 0
      },
      {
        "name": "Aluminium Sign Baby-H 4mm Profile",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sign Baby-H 5mm Profile",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sign Long-H 4mm Profile",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sign Section 150mm Profile",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Single Hinged Door",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Single Hinged Door Cottage Pane",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Single Hinged Door Midrail",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Door Lockset C030",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 115,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Window Handle Mini C040",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 71,
        "markup": 0
      },
      {
        "name": "Aluminium Square Bar 12.7mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium T-Section 20mm x 33.5mm 1.5mm 1.2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium T-Section 38mm x 1.2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Window Handle Euroline Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 16.5,
        "markup": 0
      },
      {
        "name": "Aluminium Window Handle Euroline White",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 21,
        "markup": 0
      },
      {
        "name": "Aluminium Window Handle Virage Locking White",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 245,
        "markup": 0
      },
      {
        "name": "Anti Edge Slider Lift Pin — Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 125,
        "markup": 0
      },
      {
        "name": "Atlas Door DR004",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Back To Back Knob (Mushroom)- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Back To Back Knob (Small Groove)-Aluminium Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 121,
        "markup": 0
      },
      {
        "name": "Back To Back Knob (Square)- Aluminum Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 164,
        "markup": 0
      },
      {
        "name": "Back To Back Knob Aluminium Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 149.5,
        "markup": 0
      },
      {
        "name": "Back To Back Knob(Mushroom)- Aluminium Black Large",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 305,
        "markup": 0
      },
      {
        "name": "Back To Back Knob(Mushroom)- Aluminium Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 121,
        "markup": 0
      },
      {
        "name": "Back To Back Knob(Mushroom)- Polished Stainless Steel Large",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 209,
        "markup": 0
      },
      {
        "name": "Back To Back Knob(Small Groove)-Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 149.5,
        "markup": 0
      },
      {
        "name": "Back To Back Knob(Square)- Aluminum Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 223,
        "markup": 0
      },
      {
        "name": "Back Wedge 2 fin 5mm H97",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 360,
        "markup": 0
      },
      {
        "name": "Back Wedge Corrugated Series GLA003",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 389.5,
        "markup": 0
      },
      {
        "name": "Back Wedge Corrugated Series GLA004",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 173,
        "markup": 0
      },
      {
        "name": "Back Wedge Purple PLW6",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 469,
        "markup": 0
      },
      {
        "name": "Backwedge Corrugated H23",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 498,
        "markup": 0
      },
      {
        "name": "Backwedge Corrugated H23A",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 207,
        "markup": 0
      },
      {
        "name": "Backwedge H62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 296,
        "markup": 0
      },
      {
        "name": "Backwedge H95",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 441,
        "markup": 0
      },
      {
        "name": "Backwedge H98",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 271,
        "markup": 0
      },
      {
        "name": "Backwedge Red 4mm Glass RDW4",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 378,
        "markup": 0
      },
      {
        "name": "Backwedge Solid H5",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 562,
        "markup": 0
      },
      {
        "name": "Backwedge VW2",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 212,
        "markup": 0
      },
      {
        "name": "Backwedge VW2X",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 175,
        "markup": 0
      },
      {
        "name": "Backwedge VW3",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 299,
        "markup": 0
      },
      {
        "name": "Backwedge VW5",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 539,
        "markup": 0
      },
      {
        "name": "Backwedge VW5X",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 447,
        "markup": 0
      },
      {
        "name": "Bead Gasket H177 Alt H20",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 249,
        "markup": 0
      },
      {
        "name": "Bead Gasket H20",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 322,
        "markup": 0
      },
      {
        "name": "Bead Gasket H70 Clip44",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 301,
        "markup": 0
      },
      {
        "name": "Bead Gasket H8",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 338,
        "markup": 0
      },
      {
        "name": "Bead Gasket H8 (340)",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 334,
        "markup": 0
      },
      {
        "name": "Bead Gasket VC3",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 270,
        "markup": 0
      },
      {
        "name": "Bead Gasket VC3X",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 220,
        "markup": 0
      },
      {
        "name": "BIT POZI PZ2 50mm EACH x",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 17,
        "markup": 0
      },
      {
        "name": "Bottom Comer Patch Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 192,
        "markup": 0
      },
      {
        "name": "Bottom Comer Patch Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 120,
        "markup": 0
      },
      {
        "name": "Bottom Corner Patch Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 204,
        "markup": 0
      },
      {
        "name": "BOX CLADDING 123x9mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "BSO01 Bubble Seal 4.8/5",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 404,
        "markup": 0
      },
      {
        "name": "Bubble Seal 3m 8-10mm 2.2m- Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 91,
        "markup": 0
      },
      {
        "name": "Bubble Seal 3m, 8-10mm 2.2m",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 83,
        "markup": 0
      },
      {
        "name": "Bubble Seal BS03",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 570,
        "markup": 0
      },
      {
        "name": "Burglar Bar End Cap 19 12mm x",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1.5,
        "markup": 0
      },
      {
        "name": "CABIN HOOK 100MM NATURAL",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "CABIN HOOK 150MM NATURAL",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 68,
        "markup": 0
      },
      {
        "name": "Cabin Hook Hinged 100mm Satin Chrome Plated Ring",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 150,
        "markup": 0
      },
      {
        "name": "Cabin Hook Hinged 150mm Satin Chrome Plated Ring",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 160,
        "markup": 0
      },
      {
        "name": "Caps and Washers",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2.5,
        "markup": 0
      },
      {
        "name": "Cascade Door DR007 A",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Center Patch Keep Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 192,
        "markup": 0
      },
      {
        "name": "Center Patch Keep Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 234,
        "markup": 0
      },
      {
        "name": "Center Patch Keep Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 120,
        "markup": 0
      },
      {
        "name": "Center Patch Lock With Key Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 264,
        "markup": 0
      },
      {
        "name": "Center Patch Lock With Key Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 370,
        "markup": 0
      },
      {
        "name": "Center Patch Lock With Key Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 137,
        "markup": 0
      },
      {
        "name": "Centre Lock Keep Patch Fitting FT53",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 455,
        "markup": 0
      },
      {
        "name": "Centre Lock Patch Fitting FT52",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 885,
        "markup": 0
      },
      {
        "name": "Channel Gasket GC001",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 513,
        "markup": 0
      },
      {
        "name": "Channel Gasket GC002",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 649,
        "markup": 0
      },
      {
        "name": "Channel Gasket GC003",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 671,
        "markup": 0
      },
      {
        "name": "Channel Gasket H19",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 549,
        "markup": 0
      },
      {
        "name": "Channel Gasket H21",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 575,
        "markup": 0
      },
      {
        "name": "Check Panic Bolt Redlam 8066",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-bolt.jpg",
        "material": 565,
        "markup": 0
      },
      {
        "name": "Cisa Hook & Latch Lock 25B/S — W/O Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 612,
        "markup": 0
      },
      {
        "name": "CISA Hook & Latch Lock 35mm Backset Without Cylinder —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 700,
        "markup": 0
      },
      {
        "name": "Cisa Hook Lock 25B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 430,
        "markup": 0
      },
      {
        "name": "Cisa Hook Lock 35B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 495,
        "markup": 0
      },
      {
        "name": "Cisa Latch Hook 35mm Backset W/O Cylinder —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 920,
        "markup": 0
      },
      {
        "name": "Cisa Latch Lock 25B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 325,
        "markup": 0
      },
      {
        "name": "Cisa Latch Lock 35B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 385,
        "markup": 0
      },
      {
        "name": "Cisa Roller Lock 25B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 420,
        "markup": 0
      },
      {
        "name": "Cisa Roller Lock 35B/S W/O — Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 420,
        "markup": 0
      },
      {
        "name": "Clamp for Stone Slab Tile",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 3192,
        "markup": 0
      },
      {
        "name": "Classic Exterior",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 210,
        "markup": 0
      },
      {
        "name": "Classic Exterior Flush Pull Handle PDHO05",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 93,
        "markup": 0
      },
      {
        "name": "Classic Exterior With Cylinder Hole PDHO4",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 206,
        "markup": 0
      },
      {
        "name": "Classic Interior For Double Slider PDHO02",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 495,
        "markup": 0
      },
      {
        "name": "Classic Interior with Surface Lock Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 483,
        "markup": 0
      },
      {
        "name": "Clear Packaging Tape CPT30",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 36,
        "markup": 0
      },
      {
        "name": "Clip44 Maglock Stile Fixed",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Maglock Stile Open",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Mid Rail 85mm R4 SP",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Pivot Window Cleat",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cleat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Sill R4 WP",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Transom O/H Door Closer",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "COLONIAL BAR OSBORNE 24.8 X42",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Comer Lock Patch Fitting FT50",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 885,
        "markup": 0
      },
      {
        "name": "Corner Cleat 30.5 Nylon 206/2",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cleat.jpg",
        "material": 5,
        "markup": 0
      },
      {
        "name": "Corner Cleat 50mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cleat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Corner Entry Astr Vist/Palc",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Countersunk Posi S/S STScrew 8x19 CPST0819",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-fixings.jpg",
        "material": 17,
        "markup": 0
      },
      {
        "name": "Countersunk Posi S/S STScrew 8x40 FSC-0840P-SS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-fixings.jpg",
        "material": 1.08,
        "markup": 0
      },
      {
        "name": "Countersunk Pozi S/S STScrew 8x13 CPST0813",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-fixings.jpg",
        "material": 14,
        "markup": 0
      },
      {
        "name": "Countersunk Pozi S/S STScrew 8x32 CPST0832",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-fixings.jpg",
        "material": 25,
        "markup": 0
      },
      {
        "name": "Countersunk Pozi S/S STScrew 8x50 CPST0850",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-fixings.jpg",
        "material": 30,
        "markup": 0
      },
      {
        "name": "Crealco Aluminium Door Handle Slimline",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 220,
        "markup": 0
      },
      {
        "name": "Crealco Hook Lock 23mmBS HL700/20",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 197,
        "markup": 0
      },
      {
        "name": "Cross Connector",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 12,
        "markup": 0
      },
      {
        "name": "Cup Vacuum",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 162,
        "markup": 0
      },
      {
        "name": "Custom Courier Charge Temporary Link",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 190,
        "markup": 0
      },
      {
        "name": "Cylinder Escutcheon Black Nylon LCN-CE-BLK",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 16,
        "markup": 0
      },
      {
        "name": "Cylinder Escutcheon Black Type 1 CEBT1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 6,
        "markup": 0
      },
      {
        "name": "Cylinder Escutcheon Nickle Plated LCN-CE-NIC",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 40,
        "markup": 0
      },
      {
        "name": "Cylinder Lock Euro H 65mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 115,
        "markup": 0
      },
      {
        "name": "Dead Lock 35bs Savi Long Face With 65mm Euro Cylinder...",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 267,
        "markup": 0
      },
      {
        "name": "Dead Lock H 35 BS with 65mm CYL",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 318,
        "markup": 0
      },
      {
        "name": "deadbolt, 55mm centre QS 605.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-bolt.jpg",
        "material": 67,
        "markup": 0
      },
      {
        "name": "Deadlock for Aluminium Doors H 25BS DL012SS-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 305,
        "markup": 0
      },
      {
        "name": "Decor F401 D-SHAPE HANDLE SATIN 19 X 130MM —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 411,
        "markup": 0
      },
      {
        "name": "Decor F404 STRAIGHT T- SHAPE HANDLE SATIN 32 — __.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1188,
        "markup": 0
      },
      {
        "name": "Decor F406 CRANKED T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1626,
        "markup": 0
      },
      {
        "name": "Decor F409 MITERED T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1267,
        "markup": 0
      },
      {
        "name": "Decor F410BLK MITERED T-SHAPE HANDLE BLACK 3. —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1627,
        "markup": 0
      },
      {
        "name": "Decor F416 CRANKED T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 2179,
        "markup": 0
      },
      {
        "name": "Decor F423 CRANKED T- SHAPE HANDLE SATIN 316 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1214,
        "markup": 0
      },
      {
        "name": "Decor F435 STRAIGHT T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 3223,
        "markup": 0
      },
      {
        "name": "Decor F501BLK SQUARE PULL HANDLE WITH.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 7573,
        "markup": 0
      },
      {
        "name": "Decor Pull Handle 32x500 C/C 350-GY106B/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 732,
        "markup": 0
      },
      {
        "name": "Decor Pull Handle 32x600- GY148/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1083,
        "markup": 0
      },
      {
        "name": "Decor Pull Handle 32x615 C/C 275-GY138/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1114,
        "markup": 0
      },
      {
        "name": "Decor Pull Handle 38x560 C/C 245-GY139/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1433,
        "markup": 0
      },
      {
        "name": "Decor Pull Handle 38x600 C/C 275-GY131B/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 955,
        "markup": 0
      },
      {
        "name": "Door 700 Aluminium Patio Sliding Series 6 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Door Closer QS680",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1452,
        "markup": 0
      },
      {
        "name": "Door Closer QS700",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2471,
        "markup": 0
      },
      {
        "name": "Door Hold",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 55,
        "markup": 0
      },
      {
        "name": "Door Self Closer",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2570,
        "markup": 0
      },
      {
        "name": "Double Action Floor Spring 150kg-CDP-QS880",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2522,
        "markup": 0
      },
      {
        "name": "Double Action Floor Spring 200kg-QS899",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 5740,
        "markup": 0
      },
      {
        "name": "Double Action Flush Bolt Ends HFE-SFE-END",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-bolt.jpg",
        "material": 63,
        "markup": 0
      },
      {
        "name": "Dust Socket HFE-CDS-SS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 76,
        "markup": 0
      },
      {
        "name": "E-Track Brass 5 meter",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2600,
        "markup": 0
      },
      {
        "name": "Edge Slider 90° Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 207,
        "markup": 0
      },
      {
        "name": "Edge Slider 90° Corner Piece — Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 239,
        "markup": 0
      },
      {
        "name": "Edge Slider 90° Corner Piece — Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 207,
        "markup": 0
      },
      {
        "name": "Edge Slider Anti Lift Pin Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 142,
        "markup": 0
      },
      {
        "name": "Edge Slider Glass Connection Clamp Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 134,
        "markup": 0
      },
      {
        "name": "Edge Slider Glass Connection Clamp Chrome —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 109,
        "markup": 0
      },
      {
        "name": "Edge Slider Glass Mount Conversion Kit Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 82,
        "markup": 0
      },
      {
        "name": "Edge Slider Glass Mount Conversion Kit-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 82,
        "markup": 0
      },
      {
        "name": "Edge Slider Roller Wheel Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 300,
        "markup": 0
      },
      {
        "name": "FAIIU FIXED OXXO",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FAIIU SLIDER FIXED UX",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FAIIU TRIPLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Fastflex Metal Cutting Disk 115 x 2.5x 22mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 22,
        "markup": 0
      },
      {
        "name": "Finpile Wool Pile 4 8x5mm For Aluminium Windows",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 590,
        "markup": 0
      },
      {
        "name": "Finpile Wool Pile 6. For Aluminium Doors",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 525,
        "markup": 0
      },
      {
        "name": "Fixing Lug Twist In",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Flat Roof Skylight at Aluminium",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Floor Mounted Door Stopper Half Moon HCC-CDS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-stopper.jpg",
        "material": 81,
        "markup": 0
      },
      {
        "name": "Floor Spring 100KG Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1209,
        "markup": 0
      },
      {
        "name": "Floor Spring 100KG Body Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 567,
        "markup": 0
      },
      {
        "name": "Floor Spring 100KG Body Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 317,
        "markup": 0
      },
      {
        "name": "Floor Spring Patch Fitting FT10",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 558,
        "markup": 0
      },
      {
        "name": "Floor T-Track 26mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "FLUSH GLAZING COVER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Flush Handle with Plate Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 325,
        "markup": 0
      },
      {
        "name": "Flush Handle with Plate — Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 300,
        "markup": 0
      },
      {
        "name": "Fly Screen Corner Cleat LGC- F54-PVC",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cleat.jpg",
        "material": 8,
        "markup": 0
      },
      {
        "name": "Folding Door Head",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Folding Door Jamb",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Free Pivot Bearing",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 276,
        "markup": 0
      },
      {
        "name": "Friction Stay 300 Side Hung FS153-17",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-stay.jpg",
        "material": 99,
        "markup": 0
      },
      {
        "name": "Galvanised Hex Nuts 8mm M8HNZP(BAGS)",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 42,
        "markup": 0
      },
      {
        "name": "Galvanised Threaded Rod 8mmx3m THB3M",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "Galvanised Washer 8mm M8FWBS4320ZP",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 12,
        "markup": 0
      },
      {
        "name": "Geze Door Closer TS1000C",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 947,
        "markup": 0
      },
      {
        "name": "Geze Door Handle 168966",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-handle.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "GHI Decor F400 D-SHAPE HANDLE SATIN 32 X 300M... — +",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1107,
        "markup": 0
      },
      {
        "name": "GHI Decor F402 CRANKED D- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1634,
        "markup": 0
      },
      {
        "name": "GHI Decor F403 CRANKED C- SHAPE HANDLE SATIN —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1384,
        "markup": 0
      },
      {
        "name": "GHI Decor F404BLK STRAIGHT T-SHAPE HANDLE BLACK 3... — +",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1898,
        "markup": 0
      },
      {
        "name": "GHI Decor F405 STRAIGHT T- SHAPE HANDLE POLISHE... —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1693,
        "markup": 0
      },
      {
        "name": "GHI Decor F407 S-SHAPE HANDLE SATIN 32 X 400M —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1545,
        "markup": 0
      },
      {
        "name": "GHI Decor F408 SEMI-C SHAPE HANDLE SATIN 32 X 350M —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1301,
        "markup": 0
      },
      {
        "name": "GHI Decor F410 MITERED T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1386,
        "markup": 0
      },
      {
        "name": "GHI Decor F411 STRAIGHT T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 2204,
        "markup": 0
      },
      {
        "name": "GHI Decor F411BLK STRAIGHT T-SHAPE HANDLE BLACK 3. —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 3500,
        "markup": 0
      },
      {
        "name": "GHI Decor F412 STRAIGHT T- SHAPE HANDLE POLISHE —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1313,
        "markup": 0
      },
      {
        "name": "GHI Decor F413 CRANKED T- SHAPE HANDLE SATIN 30 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1597,
        "markup": 0
      },
      {
        "name": "GHI Decor F413BLK CRANKED T-SHAPE HANDLE BLACK 3. —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 2268,
        "markup": 0
      },
      {
        "name": "GHI Decor F414 OFFSET D- SHAPE HANDLE SATIN 19 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 455,
        "markup": 0
      },
      {
        "name": "GHI Decor F415 D-SHAPE HANDLE POLISHED 19 X. —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 538,
        "markup": 0
      },
      {
        "name": "GHI Decor F416BLK CRANKED T-SHAPE HANDLE BLACK 3. —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 3073,
        "markup": 0
      },
      {
        "name": "GHI Decor F433 V-SHAPE HANDLE SATIN 325MM —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 1279,
        "markup": 0
      },
      {
        "name": "GHI Decor F434 CRANKED T- SHAPE HANDLE SATIN 32 —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 3078,
        "markup": 0
      },
      {
        "name": "GHI Decor F501 SQUARE PULL HANDLE WITH CYLINDER",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 6145,
        "markup": 0
      },
      {
        "name": "GHI Decor F502 SQUARE PULL HANDLE WITH KNOB",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 4273,
        "markup": 0
      },
      {
        "name": "GHI Decor F502BLK SQUARE PULL HANDLE WITH KNOB.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 7328,
        "markup": 0
      },
      {
        "name": "Glass Polishing 30/533/80 GRIT",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 19.5,
        "markup": 0
      },
      {
        "name": "Glass shelf 300 300mm No x Holes",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 176,
        "markup": 0
      },
      {
        "name": "Glass Shelf 300 300mm With 2 x Holes",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 188,
        "markup": 0
      },
      {
        "name": "Glass Shelf Brass/Chrome 25mm-No Hole-.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 72,
        "markup": 0
      },
      {
        "name": "Glass Shelf Holder 25mm-No Hole-Glass To Glass-Stainless.",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Glass Shelf Holder- Brass/Chrome 25mm-No Hole.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 98,
        "markup": 0
      },
      {
        "name": "Glass Shelf Holder-Brass/Black 25mm-No Hole-Glass To Glass",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 128,
        "markup": 0
      },
      {
        "name": "Glass Shelf Holder-Brass/Black 25mm-No Hole-Glass To Wall",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 93,
        "markup": 0
      },
      {
        "name": "Glass Shelf Hole-Glass To",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Glazing Back Wedge Corrugated 3mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 460,
        "markup": 0
      },
      {
        "name": "Glazing Tape V2208 9mm * — — 6mm * 15m",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 855,
        "markup": 0
      },
      {
        "name": "H Cylinder 65mm HC65",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 135,
        "markup": 0
      },
      {
        "name": "H Latch Lock 25BS With 65mm Euro Cylinder LL0125S-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 320,
        "markup": 0
      },
      {
        "name": "H Latch Lock 25BS With 65mm Euro Cylinder LL012SS-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 320,
        "markup": 0
      },
      {
        "name": "H Roller Lock 35BS With 65mm Cylinder RL0O12SS-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 332,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER DOUBLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER DOUBLE BOX JAMB",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER DOUBLE HEAD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER EXTENDED TRACK",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H FIXED INTERLOCKER 40",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H FIXED INTERLOCKER 60",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H FIXED INTERLOCKER 90",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H FIXED INTERLOCKER HD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER H SLIDING INTERLOCKER 90",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER HD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER HEAD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER HEAD COVER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER INTERLOCKER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER INTERLOCKER ADAPTOR",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER SLIDING INTERLOCKER 40",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER SLIDING INTERLOCKER HD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER TRIPLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "H/DUTY SLIDER TRIPLE BOX JAMB",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Half Cylinder lock Euro 42.5mm PCK1030",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 145,
        "markup": 0
      },
      {
        "name": "HEAD COVER 38",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Heavy Duty Brass Roller C080",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 223,
        "markup": 0
      },
      {
        "name": "Heavy Duty Nylon Roller C081",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 130,
        "markup": 0
      },
      {
        "name": "Hole Plug PVC Black Grommet 10MM",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-lug.jpg",
        "material": 4,
        "markup": 0
      },
      {
        "name": "Hole Plug PVC Black Grommet HPO1 10MM",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-lug.jpg",
        "material": 4,
        "markup": 0
      },
      {
        "name": "Hook Lock 20mm HL20",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "Hook Lock 25bs Savi (SSS) SEHL025",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 158,
        "markup": 0
      },
      {
        "name": "Hook Lock 25bs Savi SHL025X",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 325,
        "markup": 0
      },
      {
        "name": "Hook Lock 35bs With 65mm Euro",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 367,
        "markup": 0
      },
      {
        "name": "Hook Lock35BS Heritage",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 413,
        "markup": 0
      },
      {
        "name": "Horizon Door DR006",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Hornet Door Closer HDCO1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 525,
        "markup": 0
      },
      {
        "name": "Icon Cover Head",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Interlocker A",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Interlocker Extra Heavy Duty",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Interlocker Heavy Duty",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Icon Stile Lock",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Insect Screen Flyscreen Mesh ISR-FM",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 2571,
        "markup": 0
      },
      {
        "name": "Insect Screen Flyscreen Mesh permeter",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 77,
        "markup": 0
      },
      {
        "name": "Insect Screen Rolling Tool FST01",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 192,
        "markup": 0
      },
      {
        "name": "Insect Screen Round Wedge Gasket GSN-RS05",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 392,
        "markup": 0
      },
      {
        "name": "j= Palace M Interlock Fixed 65mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Javelin Magnetic Bit Holder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 17,
        "markup": 0
      },
      {
        "name": "Javelin Pozi Powerbits",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 9,
        "markup": 0
      },
      {
        "name": "Keyhole Profile Circle Escutcheon SS KESC199SS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 81,
        "markup": 0
      },
      {
        "name": "Kit for aluminium patio door flyscreens ISR-PDFK2",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 180,
        "markup": 0
      },
      {
        "name": "Latch Hook Lock 25bs Savi NEW-SELHB025Y",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 449,
        "markup": 0
      },
      {
        "name": "Latch Hook Lock 35bs Heritage HL0335S-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 393,
        "markup": 0
      },
      {
        "name": "Latch Hook Lock 35bs Heritage HL033SS-62",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 393,
        "markup": 0
      },
      {
        "name": "Latch Hook Lock 35bs Savi",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 367,
        "markup": 0
      },
      {
        "name": "Latch Hook Lock 35bs Savi SLHB0O35Y",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 367,
        "markup": 0
      },
      {
        "name": "Latch Lock 35bs Savi SAFQLL035",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 282,
        "markup": 0
      },
      {
        "name": "Latch Lock 35bs Savi SAFQLLO35",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 282,
        "markup": 0
      },
      {
        "name": "LatchLock 25mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 275,
        "markup": 0
      },
      {
        "name": "LAZY Z LOUVRE SHOPFRONT",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Linear Door DR009",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "LNS Multi Fit End Cap 12mm — Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1.8,
        "markup": 0
      },
      {
        "name": "LNS Multi Fit End Cap 12mm — White",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1.8,
        "markup": 0
      },
      {
        "name": "Loft Door DR008",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Luxe Door DR002",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "M8x24x13 Coupling Nut CN09",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 3.5,
        "markup": 0
      },
      {
        "name": "MAGLOCK DOORSTILE FIXED",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "MAGLOCK DOORSTILE OPEN",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Magnetic Door Catch Stainless Steel HCC-CMDC",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 180,
        "markup": 0
      },
      {
        "name": "Metro Door DR003",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Mini Standoff 25mm Diameter 20mm Long Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 67,
        "markup": 0
      },
      {
        "name": "Nail Anchor in",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Nylon Handle 600mm 500 Aluminium Slider SDW-500-NYL",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 35.5,
        "markup": 0
      },
      {
        "name": "Nylon Roller Wheel T-Shape Glass Spe",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 35,
        "markup": 0
      },
      {
        "name": "Oval Cylinder Small (For 20mm BS) F032",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 183,
        "markup": 0
      },
      {
        "name": "Oval Cylinder Small 20mm BS) SEOCYL5",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 183,
        "markup": 0
      },
      {
        "name": "Over Panel Patch With Pin Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 192,
        "markup": 0
      },
      {
        "name": "Over Panel Patch With Pin Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 314,
        "markup": 0
      },
      {
        "name": "Over Panel Patch With Pin Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 120,
        "markup": 0
      },
      {
        "name": "Padlock Iron 50mm Omega $1612",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 108,
        "markup": 0
      },
      {
        "name": "Palace Double Axle Roller Shopfront 255",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 65,
        "markup": 0
      },
      {
        "name": "Palace interlock fixed 60mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace interlock slide 60mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Fixed 40 H/D",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Fixed 40mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Fixed 65mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Fixed 90mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Slid 40 H/ D",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Slid 40mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Slid 65mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Interlock Slid 90mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Track 10mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Palace M Track 22mm Multi",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Pallet Wrap 17mic WRAP03",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 285,
        "markup": 0
      },
      {
        "name": "Patio Door Frame Joint Seal Set PPS-FJS700",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 14,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER FEMALE HD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER HEAD COVER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER HEAD DOUBLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER HEAD TRIPLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER INTERLOCKER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER INTERLOCKER HD",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER JAMB REVERSIBLE TRIPLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER LOCK STILE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER LOCK STILE BULL NOSE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "PATIO SLIDER REVERSIBLE",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Pivot Hinge Set CDP-PSAT",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 742,
        "markup": 0
      },
      {
        "name": "PROTECTIVE TAPE 100/90 WHITE",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 218,
        "markup": 0
      },
      {
        "name": "Pull Handle (200mm) Back To Back Square-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 359,
        "markup": 0
      },
      {
        "name": "Pull Handle(200mm)Back To Back Round-Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 343,
        "markup": 0
      },
      {
        "name": "Pull Handle(200mm)Back To Back Square-Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 428,
        "markup": 0
      },
      {
        "name": "Q 2 010 065 1527 Products vShop Gallery Blog ContactUs MT-01-1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 178,
        "markup": 0
      },
      {
        "name": "Q 2 010 065 1527 Products vShop Gallery Blog ContactUs Steel HCC-CMDC",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 180,
        "markup": 0
      },
      {
        "name": "QS1104 66mm Satin Nickel Double Cylinder, Masterkeyed, uh 2 ove",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 430,
        "markup": 0
      },
      {
        "name": "R19 SPECIAL CLADDING",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R4 FILLER",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R4SP MID RAIL 85",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R7 BTM/MID/TOP",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "R7 BTM/MID/TOP RAIL 50",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Rectangular Aluminium Tube 100mm 50mm 2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Rectangular Aluminium Tube 50mm 25mm 2mm x",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Rectangular Edge Slider Tube- Chrome 2M",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 626,
        "markup": 0
      },
      {
        "name": "Regal Door Handle Universal Blank RDH02",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 340,
        "markup": 0
      },
      {
        "name": "Regent Door DR001",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Ring Flush Pull Clutch Lever 1- AS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 175,
        "markup": 0
      },
      {
        "name": "Robe Hook Single Glass Mount- Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 315,
        "markup": 0
      },
      {
        "name": "Robe Hook Single Glass Mount- Brass Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 287,
        "markup": 0
      },
      {
        "name": "Roller Lock 25bs Savi SAFQRL025",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 295,
        "markup": 0
      },
      {
        "name": "Roller Lock 35bs Savi",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 350,
        "markup": 0
      },
      {
        "name": "Roller Lock Euro Cylinder",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 360,
        "markup": 0
      },
      {
        "name": "Roller Screen Mesh Set Black —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1200,
        "markup": 0
      },
      {
        "name": "Roller Screen Mesh Set White —",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1200,
        "markup": 0
      },
      {
        "name": "Round Pull Handle Back To Back 200mm-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 319,
        "markup": 0
      },
      {
        "name": "Round Pull Handle Back To Back 425mm-Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 338,
        "markup": 0
      },
      {
        "name": "Round Pull Handle Back To Back 425mm-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 426,
        "markup": 0
      },
      {
        "name": "Round Towel Chrome with",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 304,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 400mm With Mushroom Door Knob-Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 400mm- Chrome With Mushroom Door...",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 376,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 400mm-Black With Mushroom Door Knob",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 428,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 425mm With Handle 150mm-Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 419,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 425mm With Handle 150mm-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 426,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 600mm- Chrome With Door Knob",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 400,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 600mm- Chrome with Finnials",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 304,
        "markup": 0
      },
      {
        "name": "Round Towel Rail 600mm-Black With Door Knob",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 457,
        "markup": 0
      },
      {
        "name": "Safety Eyewear JW-SFT-E-009",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 21,
        "markup": 0
      },
      {
        "name": "Santoprene Bubble Seal BS04",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 640,
        "markup": 0
      },
      {
        "name": "SAS Decor C/C 350-GY102B/PSS/SSS",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 732,
        "markup": 0
      },
      {
        "name": "Satin Nickel Knob Cylinder with Oval Knob, Masterkeyed with 2.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 577,
        "markup": 0
      },
      {
        "name": "Savanna Door DR005",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Savignac Equinox Heavy Duty Tandem Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 84,
        "markup": 0
      },
      {
        "name": "Seal Drip & Wipe Double Fin 1m, 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 91,
        "markup": 0
      },
      {
        "name": "Seal Drip & Wipe Double Fin- Black 1m 8-10mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 91,
        "markup": 0
      },
      {
        "name": "Securistyle Defender Friction Stay Side Hung 300mm A070.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-stay.jpg",
        "material": 560,
        "markup": 0
      },
      {
        "name": "Securistyle Defender Friction Stay Side Hung 300mm A070...",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-stay.jpg",
        "material": 560,
        "markup": 0
      },
      {
        "name": "Securistyle Heavy Duty",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1210,
        "markup": 0
      },
      {
        "name": "Sherwood Countersink 10.4mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 97,
        "markup": 0
      },
      {
        "name": "Side-Mount Adapter 50mm Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 335,
        "markup": 0
      },
      {
        "name": "Side-Mount Adapter 50mm- Brushed Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 276,
        "markup": 0
      },
      {
        "name": "Single Wheel Patio Sliding Door Brass Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 59,
        "markup": 0
      },
      {
        "name": "Ski Rope Polyethylene 1073",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 105,
        "markup": 0
      },
      {
        "name": "Sleeve For Side-Mount Adapter 50mm-Brushed Stainless Steel",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 135,
        "markup": 0
      },
      {
        "name": "Slimline Stainless Steel Door Handle",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 415,
        "markup": 0
      },
      {
        "name": "SPINDLE FOR ALUMINIUM DOORS TO SUIT F501/F502",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 468,
        "markup": 0
      },
      {
        "name": "SQUARE (BURGLAR) BAR 12112",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SQUARE (BURGLAR) BAR WITH SCREWPORT 12/12 M",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-fixings.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "STAINLESS STEEL SINGLE ROLLER WHEELS (GHI)15M",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 25,
        "markup": 0
      },
      {
        "name": "steel lockcase",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 33,
        "markup": 0
      },
      {
        "name": "Swift28 Corner Cleat 50mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cleat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Fixing Lug Twist In",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift28 Sidelight Sill 65mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Comer Cleat 40mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cleat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Fixing Lug Twist In S",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Fixing Lug Twist L in",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift30.5 Sidelight Sill 65mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Corner Cleat 50mm",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-cleat.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift34 Fixing Lug Twist In",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Swift36 Fixing Lug",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-lug.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Atlantic Corner Sliding",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Onyx Corner Sliding",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Sandton Walk-in/Fixed",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Silverline Hinged —",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Zimbali Walk-In/Fixed",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Three-Claw Aluminium Heavy Duty 165kg Vacuum Glass Lifti",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1314,
        "markup": 0
      },
      {
        "name": "Three-Claw Duty 165kg",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 1314,
        "markup": 0
      },
      {
        "name": "Thumb Lock 60mm Cylinder F078",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 226,
        "markup": 0
      },
      {
        "name": "Thumb Lock Brass Cylinder Half 43mm F033",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-cylinder.jpg",
        "material": 132,
        "markup": 0
      },
      {
        "name": "Top Centre Pivot Plate",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Top Corner Patch Black Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 192,
        "markup": 0
      },
      {
        "name": "Top Corner Patch Body",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 442,
        "markup": 0
      },
      {
        "name": "Top Corner Patch Chrome Cover",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 120,
        "markup": 0
      },
      {
        "name": "Top Pivot Patch Fitting FT20",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 558,
        "markup": 0
      },
      {
        "name": "Top Pivot Pin",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 132,
        "markup": 0
      },
      {
        "name": "Touch Up Spray Conways — Charcoal",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 148,
        "markup": 0
      },
      {
        "name": "Trang! Ins Sem Midrail",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Transparent Burglar Bars 3050x32x5mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 280,
        "markup": 0
      },
      {
        "name": "U Shaped Glass Connector SN SGC465-SN",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 235,
        "markup": 0
      },
      {
        "name": "Vista Duo Full End Guide",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 396,
        "markup": 0
      },
      {
        "name": "Vista Duo Full End Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 663,
        "markup": 0
      },
      {
        "name": "Vista Duo Handle Hinge",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 331,
        "markup": 0
      },
      {
        "name": "Vista Duo Hinge",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 180,
        "markup": 0
      },
      {
        "name": "Vista Duo Meeting End Guide",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 423,
        "markup": 0
      },
      {
        "name": "Vista Duo Meeting End Roller",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-clamp.jpg",
        "material": 663,
        "markup": 0
      },
      {
        "name": "Vistafold Head",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Vistafold Jamb",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Vistafold Multi Sill",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Vistafold Sill",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-clamp.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Wall Plugs SMMWWP(PE)",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-lug.jpg",
        "material": 0.3,
        "markup": 0
      },
      {
        "name": "Window Handle Screw 8X9 C/S Blunt Point (PACK of 100)",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-handle.jpg",
        "material": 53,
        "markup": 0
      },
      {
        "name": "Y Gasket Wide Neck BUT004",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-pile.jpg",
        "material": 580,
        "markup": 0
      }
    ],
    "cover": "/photos/shop-clamp.jpg"
  },
  {
    "title": "Windows",
    "products": windowProducts(),
    "cover": "/photos/glaze-windows.jpg"
  },
  {
    "title": "Doors",
    "products": [
      ...doorProducts(),
      {
        "name": "Full pane hinged entrance door",
        "detail": "Jarida. Widths 900, 1500 and 1800 mm. Height 2100 mm. Frame price to be confirmed.",
        "image": "/photos/shop-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Classic hinged entrance door",
        "detail": "Jarida classic. Widths 900, 1500 and 1800 mm. Height 2100 mm. Frame price to be confirmed.",
        "image": "/photos/shop-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Cape Victorian hinged entrance door",
        "detail": "Jarida Cape Victorian. Widths 900, 1500 and 1800 mm. Height 2100 mm. Frame price to be confirmed.",
        "image": "/photos/shop-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Sliding folding door",
        "detail": "Jarida. 3, 4, 5, 6 or 10 panes. Height 2100 or 2400 mm. Widths 1800–5600 mm. Frame price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Patio sliding door",
        "detail": "Jarida patio slider. 2, 3 or 4 panes. Height 2100 mm. Widths 1500–6000 mm. Frame price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "4 Aluminium Sliding Folding Door Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Heavy Duty Sliding Door 2 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Heavy Duty Sliding Door 3 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Heavy Duty Sliding Door 4 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Heavy Duty Sliding Door 6 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door 700 Series 2 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door 700 Series 3 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door 700 Series 4 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door 700 Series 6 Panel",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Patio Sliding Door Stopper",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 11,
        "markup": 0
      },
      {
        "name": "Aluminium Side Light for Sliding Door 700 Series",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 10 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 3 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 5 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 6 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 7 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium Sliding Folding Door 8 Panel Vistafold",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-fold.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Side Light Heavy Duty Sliding Door",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-slide-door.jpg",
        "material": 0,
        "markup": 0
      }
    ],
    "cover": "/photos/shop-door.jpg"
  },
  {
    "title": "Showers",
    "products": [
      {
        "name": "Frameless Shower 2175",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 8773",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9080",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9098",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9142",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9143",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9147",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9161",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Frameless Shower 9162",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "i The Urban Slider SHO09 — Sliding Shower Door (Black)",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-slide.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Aurelia Hinged Shower —",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Camps Sliding Shower",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-slide.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Constantia Walk-In SH004 — Walk-in/Fixed Shower (Gold)",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Melrose Hinged Shower —",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Silverline Hinged Door Hinged Shower Door. —",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Urban Slider SHO09 — Sliding Shower Door (Black)",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-slide.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "The Zimbali Walk-In SH005 — Walk-in/Fixed Shower (Black)",
        "detail": "Price to be confirmed.",
        "image": "/photos/glaze-shower-pivot.jpg",
        "material": 0,
        "markup": 0
      }
    ],
    "cover": "/photos/glaze-shower-pivot.jpg"
  },
  {
    "title": "Balustrades",
    "products": [
      {
        "name": "19mm Glass Mount Support Bar Stabilizer(Straight Through)",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 175,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 190,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Brass Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 159,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Polished Stainless.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 167,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Stainless Steel Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 207,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Stainless Steel Satin.",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Zinc Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 160,
        "markup": 0
      },
      {
        "name": "19mm Glass Mount Support Bar Stabilizer-Zinc Chrome.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 209,
        "markup": 0
      },
      {
        "name": "19mm T-Coupler Stabilizer- Stainless Steel Satin Gold",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "19mm T-Coupler Stabilizer-Brass Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 203,
        "markup": 0
      },
      {
        "name": "19mm Tee-Coupler Stabilizer- Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 302,
        "markup": 0
      },
      {
        "name": "19mm Wall Mount 45° Support Bar Stabilizer-Brass Black",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 180,
        "markup": 0
      },
      {
        "name": "19mm Wall Mount 45° Support Bar Stabilizer-Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 149,
        "markup": 0
      },
      {
        "name": "19mm Wall Mount 45° Support Bar Stabilizer-Stainless Steel",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Aluminium R1 Spigot Cut SFS003",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balpost.jpg",
        "material": 3.5,
        "markup": 0
      },
      {
        "name": "Aluminium R4 Spigot Cut",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balpost.jpg",
        "material": 9.5,
        "markup": 0
      },
      {
        "name": "Aluminium Shopfront Box Spigot",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balpost.jpg",
        "material": 9.5,
        "markup": 0
      },
      {
        "name": "Bullet Spigot Core 20mm X — 130mm Threaded Rod & Cover.",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balpost.jpg",
        "material": 991,
        "markup": 0
      },
      {
        "name": "Clip44 Spigot Box Support",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balpost.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Clip44 Spigot Head Sill Midrl",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balpost.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SPIGOT 26 FRAME",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balpost.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "SPIGOT DOOR",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balpost.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Stabilizer Bar 19mm-Aluminium Black per m",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 127,
        "markup": 0
      },
      {
        "name": "Stabilizer Bar 19mm-Stainless Steel Satin Gold 1.5M",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Stabilizer Bar 19mm-Stainless Steel Satin Gold 2M",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Stabilizer Bar 19mm-Stainless Steel Satin Gold Per M",
        "detail": "Price to be confirmed.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Stabilizer Bar Steel Chrome",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/shop-balustrade.jpg",
        "material": 140,
        "markup": 0
      }
    ],
    "cover": "/photos/shop-balustrade.jpg"
  },
  {
    "title": "Lighting and electricity",
    "products": [
      {
        "name": "Interior lighting",
        "detail": "Lamps and fittings for a finished interior.",
        "image": "/photos/lighting.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Yard and facade lighting",
        "detail": "External lighting for a yard or facade.",
        "image": "/photos/yard-light.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Electrical supply",
        "detail": "Cable, fittings and electrical supply for a contract.",
        "image": "/photos/electrical.jpg",
        "material": 0,
        "markup": 0
      }
    ]
  },
  {
    "title": "Tools and machines",
    "products": [
      {
        "name": "Cutter Red",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 89,
        "markup": 0
      },
      {
        "name": "Diamantor Glass Cutter Black K101",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 455,
        "markup": 0
      },
      {
        "name": "Diamantor Glass Cutter Standard K100",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "Dust Mask FFP1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 7.6,
        "markup": 0
      },
      {
        "name": "Ear Plugs EP",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 7,
        "markup": 0
      },
      {
        "name": "Ear Protector EP76",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 33,
        "markup": 0
      },
      {
        "name": "Enduro Diamond Blade 115 EN15",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "Fastflex Blade 230",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 45,
        "markup": 0
      },
      {
        "name": "Glass Breaking Pliers 200mm ND8-200P",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 198,
        "markup": 0
      },
      {
        "name": "Glass tile drill 6mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 102,
        "markup": 0
      },
      {
        "name": "Gloves, PowerGrab Latex, 9 size",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 135,
        "markup": 0
      },
      {
        "name": "Gloves, PowerGrab Plus, Blue Latex, 9 size",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 135,
        "markup": 0
      },
      {
        "name": "Hack Saw Blade Eclipse Bi-Metal 300x13x24TPI Net",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 43,
        "markup": 0
      },
      {
        "name": "Industrial Aluminium Blade 250mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 410,
        "markup": 0
      },
      {
        "name": "Javelin Diamond Blade DIA-S- 230",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 160,
        "markup": 0
      },
      {
        "name": "Javelin Fully Ground Drill",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 8.5,
        "markup": 0
      },
      {
        "name": "Javelin SDS 6x210mm Concrete Drill Bit",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 56,
        "markup": 0
      },
      {
        "name": "Javelin SDS 6x260mm Concrete Drill Bit",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 49,
        "markup": 0
      },
      {
        "name": "Javelin SDS 8x210mm Concrete Drill Bit",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 76,
        "markup": 0
      },
      {
        "name": "Javelin SDS 8x260mm Concrete Drill Bit",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 135,
        "markup": 0
      },
      {
        "name": "Nitrile Cut Resistant Gloves",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 75,
        "markup": 0
      },
      {
        "name": "Router Bit HS 8x7x14 (35) x80",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 195,
        "markup": 0
      },
      {
        "name": "Ruwag Drill Bit Industrial Metal 6.0mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 60,
        "markup": 0
      },
      {
        "name": "Ruwag SDS Plus Drill 6x210mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 79,
        "markup": 0
      },
      {
        "name": "Speed Cutter MT-01-1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 178,
        "markup": 0
      },
      {
        "name": "Speed Cutter with 6 Sides",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 270,
        "markup": 0
      },
      {
        "name": "Suction Cup",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 1898,
        "markup": 0
      },
      {
        "name": "Two-Claw 105kg Glass Lifting Suction Cup",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 1094,
        "markup": 0
      },
      {
        "name": "Utility Knife Blade TKB0OO1",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/power-tools.jpg",
        "material": 2,
        "markup": 0
      },
      {
        "name": "Y LOUVRE BLADE",
        "detail": "Price to be confirmed.",
        "image": "/photos/power-tools.jpg",
        "material": 0,
        "markup": 0
      }
    ],
    "cover": "/photos/power-tools.jpg"
  },
  {
    "title": "Office support",
    "products": [
      {
        "name": "Printers",
        "detail": "Printers for the office.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Toners and cartridges",
        "detail": "Toners and cartridges for the printers we supply.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Computers",
        "detail": "Computers for the office.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Peripherals",
        "detail": "Screens, keyboards and other peripherals.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Storage",
        "detail": "Storage for files and equipment.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      },
      {
        "name": "Software support",
        "detail": "Support for the software on the machines we supply.",
        "image": "/photos/boardroom.jpg",
        "material": 0,
        "markup": 0
      }
    ]
  },
  {
    "title": "Building and construction",
    "products": [
      {
        "name": "Bobbing Grease TLP-BG",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 245,
        "markup": 0
      },
      {
        "name": "Bubble wrap",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 425,
        "markup": 0
      },
      {
        "name": "Chipboard Screw 10x70 CBSZYP",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 59,
        "markup": 0
      },
      {
        "name": "Chipboard Screws 12 100 x CBSZYP",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 92,
        "markup": 0
      },
      {
        "name": "Concrete Nails 40mm",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 2,
        "markup": 0
      },
      {
        "name": "Crealco Acrylic Silicone ASL- CAS-WHT",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 35,
        "markup": 0
      },
      {
        "name": "GHI Multipurpose Lubricant Spray 801",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 125,
        "markup": 0
      },
      {
        "name": "GHI Touch-Up Paint at Aluminium",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 200,
        "markup": 0
      },
      {
        "name": "Masking Tape MT802440",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 27,
        "markup": 0
      },
      {
        "name": "Olive Structural Silicone SG71",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 215,
        "markup": 0
      },
      {
        "name": "Olivia Silicone Neutral Plus SIL003",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 75,
        "markup": 0
      },
      {
        "name": "Rags 5kg 1021",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 170,
        "markup": 0
      },
      {
        "name": "Universal Crealco Silicone Sealant",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 75,
        "markup": 0
      },
      {
        "name": "Yellow Protection Tape 48x100m(big/yellow) H207A",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 168,
        "markup": 0
      },
      {
        "name": "Yellow Protection Tape H2066A",
        "detail": "Catalogue price, before any further mark-up.",
        "image": "/photos/civil.jpg",
        "material": 56,
        "markup": 0
      }
    ],
    "cover": "/photos/civil.jpg"
  }
];

export const shopGroups = shopGroupsRaw.map((group) => ({
  ...group,
  products: [...group.products, ...(schematechByGroup[group.title] ?? [])],
}));
