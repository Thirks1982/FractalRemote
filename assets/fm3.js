// Adapted from ForgeFX MIDI, Copyright 2026 Stephen Staker. Apache-2.0. See vendor/LICENSE and NOTICE. Read-only FM3 subset, transpiled and wrapped.
const FM3File=(()=>{
const {fractalChecksum}=(()=>{
function fractalChecksum(bytes) {
    let acc = 0;
    for (const b of bytes)acc ^= b;
    return acc & 0x7f;
}

return {fractalChecksum}})()
const {FM3_ROSTERS}=(()=>{
const AMP_ROSTER = [
    {
        "value": 0,
        "name": "59 Bassguy Bright",
        "manufacturer": "Fender",
        "basedOn": "1959 narrow-panel Fender Tweed Bassman, 5F6-A"
    },
    {
        "value": 1,
        "name": "65 Bassguy Normal",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 2,
        "name": "Vibrato Verb",
        "manufacturer": "Fender",
        "basedOn": "Fender Vibroverb, old model"
    },
    {
        "value": 3,
        "name": "Deluxe Verb Vibrato",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 4,
        "name": "Double Verb Vibrato",
        "manufacturer": "Fender",
        "basedOn": "1966 blackface Fender Twin Reverb"
    },
    {
        "value": 5,
        "name": "JR Blues",
        "manufacturer": "Fender",
        "basedOn": "Fender Blues Junior"
    },
    {
        "value": 6,
        "name": "Class-A 15W TB",
        "manufacturer": "Vox",
        "basedOn": "Vox AC15 Top Boost"
    },
    {
        "value": 7,
        "name": "Class-A 30W",
        "manufacturer": "Vox",
        "basedOn": "Vox AC30"
    },
    {
        "value": 8,
        "name": "Class-A 30W TB",
        "manufacturer": "Vox",
        "basedOn": null
    },
    {
        "value": 9,
        "name": "Brit JM45",
        "manufacturer": "Marshall",
        "basedOn": "Marshall JTM 45"
    },
    {
        "value": 10,
        "name": "Plexi 50W Normal",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 11,
        "name": "Plexi 50W High 1",
        "manufacturer": "Marshall",
        "basedOn": "1967 50W Marshall Plexi"
    },
    {
        "value": 12,
        "name": "1987X Normal",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 13,
        "name": "1987X Treble",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 14,
        "name": "Brit 800 2204 High",
        "manufacturer": "Marshall",
        "basedOn": "50W Marshall JCM 800 2204"
    },
    {
        "value": 15,
        "name": "Brit Super",
        "manufacturer": "Marshall",
        "basedOn": "Marshall AFD100 schematics"
    },
    {
        "value": 16,
        "name": "Hipower Normal",
        "manufacturer": "Hiwatt",
        "basedOn": null
    },
    {
        "value": 17,
        "name": "Hipower Brilliant",
        "manufacturer": "Hiwatt",
        "basedOn": "Hiwatt DR103"
    },
    {
        "value": 18,
        "name": "USA MK IV Rhythm 1",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 19,
        "name": "USA Pre Clean",
        "manufacturer": "Mesa",
        "basedOn": "MESA TriAxis preamp"
    },
    {
        "value": 20,
        "name": "USA MK IV Rhythm 2",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 21,
        "name": "USA MK IIC+",
        "manufacturer": "Mesa",
        "basedOn": "MESA/Boogie Mark IIC+"
    },
    {
        "value": 22,
        "name": "USA MK IIC+ Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 23,
        "name": "USA MK IV Lead",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 24,
        "name": "USA MK IV Lead Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 25,
        "name": "Recto2 Orange Vintage",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 26,
        "name": "Recto2 Orange Modern",
        "manufacturer": "Mesa",
        "basedOn": "MESA Dual Rectifier, 3 channels"
    },
    {
        "value": 27,
        "name": "Recto2 Red Vintage",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 28,
        "name": "Recto2 Red Modern",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 29,
        "name": "Euro Blue",
        "manufacturer": "Bogner",
        "basedOn": "Bogner Ecstasy 20th Anniversary"
    },
    {
        "value": 30,
        "name": "Euro Red",
        "manufacturer": "Bogner",
        "basedOn": null
    },
    {
        "value": 31,
        "name": "Shiver Clean",
        "manufacturer": "Bogner",
        "basedOn": "Bogner Shiva 20th Anniversary"
    },
    {
        "value": 32,
        "name": "Shiver Lead",
        "manufacturer": "Bogner",
        "basedOn": null
    },
    {
        "value": 33,
        "name": "Euro Uber",
        "manufacturer": "Bogner",
        "basedOn": "Bogner Uberschall"
    },
    {
        "value": 34,
        "name": "Solo 99 Clean",
        "manufacturer": "Soldano",
        "basedOn": "Soldano/Caswell X99 preamp"
    },
    {
        "value": 35,
        "name": "Solo 100 Rhythm",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 36,
        "name": "Solo 100 Lead",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 37,
        "name": "Friedman BE V1",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 38,
        "name": "Friedman HBE V1",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 39,
        "name": "PVH 6160 Block Lead",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 40,
        "name": "Mr Z MZ-38",
        "manufacturer": "Dr. Z",
        "basedOn": "Dr. Z Maz 38 SR"
    },
    {
        "value": 41,
        "name": "CA3+ Rhythm",
        "manufacturer": "Custom Audio Amplifiers",
        "basedOn": null
    },
    {
        "value": 42,
        "name": "CA3+ Lead",
        "manufacturer": "Custom Audio Amplifiers",
        "basedOn": null
    },
    {
        "value": 43,
        "name": "Wrecker Rocket",
        "manufacturer": "Trainwreck",
        "basedOn": "Trainwreck Rocket"
    },
    {
        "value": 44,
        "name": "Cornfed M50",
        "manufacturer": "Cornford",
        "basedOn": "Cornford MK50 II"
    },
    {
        "value": 45,
        "name": "Carol-Ann OD-2",
        "manufacturer": "Carol-Ann",
        "basedOn": "Carol-Ann OD-2"
    },
    {
        "value": 46,
        "name": "Fryette D60 Less",
        "manufacturer": "Fryette",
        "basedOn": "Fryette Deliverance 60 Series II"
    },
    {
        "value": 47,
        "name": "Fryette D60 More",
        "manufacturer": "Fryette",
        "basedOn": null
    },
    {
        "value": 48,
        "name": "Brit Brown",
        "manufacturer": "Marshall",
        "basedOn": "custom model: Plexi \"Brown Sound\""
    },
    {
        "value": 49,
        "name": "Citrus RV50",
        "manufacturer": "Orange",
        "basedOn": "Orange Rockerverb 50 MK II"
    },
    {
        "value": 50,
        "name": "Jazz 120",
        "manufacturer": "Roland",
        "basedOn": "Roland Jazz Chorus 120"
    },
    {
        "value": 51,
        "name": "Energyball",
        "manufacturer": "Engl",
        "basedOn": "Engl Powerball"
    },
    {
        "value": 52,
        "name": "ODS-100 Clean",
        "manufacturer": "Dumble",
        "basedOn": "Dumble Overdrive Special"
    },
    {
        "value": 53,
        "name": "ODS-100 HRM",
        "manufacturer": "Dumble",
        "basedOn": null
    },
    {
        "value": 54,
        "name": "FAS Rhythm",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 55,
        "name": "FAS Lead 1",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 56,
        "name": "FAS Lead 2",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 57,
        "name": "FAS Modern",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 58,
        "name": "Das Metall",
        "manufacturer": "Diezel",
        "basedOn": "Diezel VH4 schematics"
    },
    {
        "value": 59,
        "name": "Brit Pre",
        "manufacturer": "Marshall",
        "basedOn": "Marshall JMP-1 preamp"
    },
    {
        "value": 60,
        "name": "Buddah DuoMaster",
        "manufacturer": "Budda",
        "basedOn": "Budda Twinmaster"
    },
    {
        "value": 61,
        "name": "Matchbox Chiefman 1",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 62,
        "name": "Matchbox Chiefman 2",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 63,
        "name": "Cameron CCV 1A",
        "manufacturer": "Cameron",
        "basedOn": "Cameron CCV-100"
    },
    {
        "value": 64,
        "name": "Cameron CCV 2A",
        "manufacturer": "Cameron",
        "basedOn": null
    },
    {
        "value": 65,
        "name": "SV Bass 2",
        "manufacturer": "Ampeg",
        "basedOn": null
    },
    {
        "value": 66,
        "name": "Tube Pre",
        "manufacturer": "FAS",
        "basedOn": "generic tube preamp model"
    },
    {
        "value": 67,
        "name": "FAS Brown",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 68,
        "name": "Big Hair",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 69,
        "name": "Solo 99 Lead",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 70,
        "name": "Supertweed",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 71,
        "name": "Texas Star Lead",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 72,
        "name": "FAS Wreck",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 73,
        "name": "Brit JVM OD1 Orange",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 74,
        "name": "Brit JVM OD2 Orange",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 75,
        "name": "FAS 6160",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 76,
        "name": "Legend 100",
        "manufacturer": "Carvin",
        "basedOn": "Steve Vai's Carvin Legacy VL100"
    },
    {
        "value": 77,
        "name": "USA MK IV Lead Mid",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 78,
        "name": "USA MK IV Lead Mid Bright",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 79,
        "name": "Princetone 5F2",
        "manufacturer": "Fender",
        "basedOn": "Fender Tweed Princeton, 5F2-A"
    },
    {
        "value": 80,
        "name": "Blankenship Leeds",
        "manufacturer": "Blankenship",
        "basedOn": "Dweezil Zappa's Blankenship Leeds 21"
    },
    {
        "value": 81,
        "name": "5153 100W Green",
        "manufacturer": "EVH",
        "basedOn": null
    },
    {
        "value": 82,
        "name": "5153 100W Blue",
        "manufacturer": "EVH",
        "basedOn": "EVH 5150-III"
    },
    {
        "value": 83,
        "name": "5153 100W Red",
        "manufacturer": "EVH",
        "basedOn": null
    },
    {
        "value": 84,
        "name": "Solo 88 Rhythm",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 85,
        "name": "Div/13 CJ",
        "manufacturer": "Divided By 13",
        "basedOn": "Divided By 13 CJ 11"
    },
    {
        "value": 86,
        "name": "Herbie CH2-",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 87,
        "name": "Herbie CH2+",
        "manufacturer": "Diezel",
        "basedOn": "Diezel Herbert"
    },
    {
        "value": 88,
        "name": "Herbie CH3",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 89,
        "name": "Dirty Shirley 1",
        "manufacturer": "Friedman",
        "basedOn": "40W Friedman Dirty Shirley"
    },
    {
        "value": 90,
        "name": "Dizzy V4 Blue 2",
        "manufacturer": "Diezel",
        "basedOn": "Diezel VH4"
    },
    {
        "value": 91,
        "name": "Dizzy V4 Blue 3",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 92,
        "name": "Dizzy V4 Blue 4",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 93,
        "name": "Suhr Badger 18",
        "manufacturer": "Suhr",
        "basedOn": "Suhr Badger 18"
    },
    {
        "value": 94,
        "name": "Suhr Badger 30",
        "manufacturer": "Suhr",
        "basedOn": "Suhr Badger 30"
    },
    {
        "value": 95,
        "name": "Princetone AA964",
        "manufacturer": "Fender",
        "basedOn": "silverface Fender Princeton without reverb, AA964"
    },
    {
        "value": 96,
        "name": "Supremo Trem",
        "manufacturer": "Supro",
        "basedOn": "Supro 1964T"
    },
    {
        "value": 97,
        "name": "Atomica Low",
        "manufacturer": "Atomica",
        "basedOn": null
    },
    {
        "value": 98,
        "name": "Atomica High",
        "manufacturer": "Atomica",
        "basedOn": "Cameron Atomica"
    },
    {
        "value": 99,
        "name": "Deluxe Tweed Jumped",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 100,
        "name": "Spawn Q-Rod OD2-1",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 101,
        "name": "Spawn Q-Rod OD2-2",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 102,
        "name": "Spawn Q-Rod OD2-3",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 103,
        "name": "Brit Silver",
        "manufacturer": "Marshall",
        "basedOn": "Marshall Silver Jubilee, previously: Lerxst Omega"
    },
    {
        "value": 104,
        "name": "Spawn Nitrous 2",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 105,
        "name": "FAS Crunch",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 106,
        "name": "Two Stone J35 PAB",
        "manufacturer": "Two-Rock",
        "basedOn": null
    },
    {
        "value": 107,
        "name": "Fox ODS",
        "manufacturer": "Fuchs",
        "basedOn": "Fuchs Overdrive Supreme 50"
    },
    {
        "value": 108,
        "name": "Hot Kitty",
        "manufacturer": "Bad Cat",
        "basedOn": "Bad Cat Hot Cat 30"
    },
    {
        "value": 109,
        "name": "Band-Commander",
        "manufacturer": "Fender",
        "basedOn": "1968 silverface/blackface Fender Bandmaster head, AB763"
    },
    {
        "value": 110,
        "name": "Super Verb Vibrato",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 111,
        "name": "Vibra-King",
        "manufacturer": "Fender",
        "basedOn": "custom Fender Vibro-King"
    },
    {
        "value": 112,
        "name": "Gibtone Scout",
        "manufacturer": "Gibson",
        "basedOn": "Gibson GA17RVT Scout"
    },
    {
        "value": 113,
        "name": "PVH 6160+ Lead",
        "manufacturer": "Peavey",
        "basedOn": null
    },
    {
        "value": 114,
        "name": "Solo 100 Clean",
        "manufacturer": "Soldano",
        "basedOn": "Soldano SLO-100"
    },
    {
        "value": 115,
        "name": "USA Pre LD2 Green",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 116,
        "name": "USA Pre LD2 Yellow",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 117,
        "name": "CA3+ Clean",
        "manufacturer": "Custom Audio Amplifiers",
        "basedOn": "Custom Audio Amplifiers 3+ SE preamp"
    },
    {
        "value": 118,
        "name": "Fox ODS Mid",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 119,
        "name": "Brit JVM OD1 Green",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 120,
        "name": "Brit JVM OD2 Green",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 121,
        "name": "Vibrato Lux",
        "manufacturer": "Fender",
        "basedOn": "1962/1963 brownface Fender Vibrolux, 6G11"
    },
    {
        "value": 122,
        "name": "Brit 800 Mod",
        "manufacturer": "Marshall",
        "basedOn": "50W Marshall JCM 800 with modifications"
    },
    {
        "value": 123,
        "name": "Nuclear-Tone",
        "manufacturer": "Swart",
        "basedOn": "Swart Atomic Space Tone"
    },
    {
        "value": 124,
        "name": "Bludojai Clean",
        "manufacturer": "Bludotone",
        "basedOn": "Bludotone Ojai"
    },
    {
        "value": 125,
        "name": "Bludojai Lead PAB",
        "manufacturer": "Bludotone",
        "basedOn": null
    },
    {
        "value": 126,
        "name": "Plexi 100W High",
        "manufacturer": "Marshall",
        "basedOn": "1969 100W Marshall Plexi"
    },
    {
        "value": 127,
        "name": "Plexi 100W Normal",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 128,
        "name": "Ruby Rocket Bright",
        "manufacturer": "Ruby",
        "basedOn": null
    },
    {
        "value": 129,
        "name": "AC-20 EF86 Bass",
        "manufacturer": "Morgan",
        "basedOn": null
    },
    {
        "value": 130,
        "name": "Princetone Reverb",
        "manufacturer": "Fender",
        "basedOn": "1966 blackface Fender Princeton with reverb, AA964"
    },
    {
        "value": 131,
        "name": "Comet Concourse",
        "manufacturer": "Komet",
        "basedOn": "Komet Concorde"
    },
    {
        "value": 132,
        "name": "FAS Modern II",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 133,
        "name": "Carol-Ann Triptik Modern",
        "manufacturer": "Carol-Ann",
        "basedOn": null
    },
    {
        "value": 134,
        "name": "Carol-Ann Triptik Classic",
        "manufacturer": "Carol-Ann",
        "basedOn": "Carol-Ann Triptik"
    },
    {
        "value": 135,
        "name": "Carol-Ann Triptik Clean",
        "manufacturer": "Carol-Ann",
        "basedOn": null
    },
    {
        "value": 136,
        "name": "Thordendal Vintage",
        "manufacturer": "FAS",
        "basedOn": null
    },
    {
        "value": 137,
        "name": "Thordendal Modern",
        "manufacturer": "FAS",
        "basedOn": "custom model of MESA Dual Rectifier"
    },
    {
        "value": 138,
        "name": "ODS-100 HRM Mid",
        "manufacturer": "Dumble",
        "basedOn": null
    },
    {
        "value": 139,
        "name": "Euro Blue Modern",
        "manufacturer": "Bogner",
        "basedOn": null
    },
    {
        "value": 140,
        "name": "Euro Red Modern",
        "manufacturer": "Bogner",
        "basedOn": null
    },
    {
        "value": 141,
        "name": "Plexi 50W Jumped",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 142,
        "name": "AC-20 EF86 Treble",
        "manufacturer": "Morgan",
        "basedOn": null
    },
    {
        "value": 143,
        "name": "Comet 60",
        "manufacturer": "Komet",
        "basedOn": "Komet 60"
    },
    {
        "value": 144,
        "name": "Hipower Jumped",
        "manufacturer": "Hiwatt",
        "basedOn": null
    },
    {
        "value": 145,
        "name": "Plexi 100W Jumped",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 146,
        "name": "Brit JM45 Jumped",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 147,
        "name": "1987X Jumped",
        "manufacturer": "Marshall",
        "basedOn": "50W Marshall 1987X reissue"
    },
    {
        "value": 148,
        "name": "Recto1 Orange Normal",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 149,
        "name": "Recto1 Red",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 150,
        "name": "ODS-100 Ford PAB",
        "manufacturer": "Dumble",
        "basedOn": null
    },
    {
        "value": 151,
        "name": "Bogfish Strato",
        "manufacturer": "Bogner",
        "basedOn": null
    },
    {
        "value": 152,
        "name": "Bogfish Brown",
        "manufacturer": "Bogner",
        "basedOn": "Bogner Fish preamp"
    },
    {
        "value": 153,
        "name": "5F1 Tweed",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 154,
        "name": "Wrecker Express",
        "manufacturer": "Trainwreck",
        "basedOn": "Trainwreck Express"
    },
    {
        "value": 155,
        "name": "Two Stone J35",
        "manufacturer": "Two-Rock",
        "basedOn": "Two-Rock Jet 35"
    },
    {
        "value": 156,
        "name": "ODS-100 Ford",
        "manufacturer": "Dumble",
        "basedOn": null
    },
    {
        "value": 157,
        "name": "Mr Z MZ-8",
        "manufacturer": "Dr. Z",
        "basedOn": "Dr. Z Maz 8"
    },
    {
        "value": 158,
        "name": "Car Ambler",
        "manufacturer": "Carr",
        "basedOn": "Carr Rambler"
    },
    {
        "value": 159,
        "name": "USA Metro Blues",
        "manufacturer": "Mesa",
        "basedOn": "MESA Subway Blues"
    },
    {
        "value": 160,
        "name": "Wrecker Liverpool",
        "manufacturer": "Trainwreck",
        "basedOn": "Trainwreck Liverpool"
    },
    {
        "value": 161,
        "name": "Citrus Terrier",
        "manufacturer": "Orange",
        "basedOn": "Orange Tiny Terror"
    },
    {
        "value": 162,
        "name": "Citrus A30 Clean",
        "manufacturer": "Orange",
        "basedOn": "Orange AD30HTC"
    },
    {
        "value": 163,
        "name": "Citrus A30 Dirty",
        "manufacturer": "Orange",
        "basedOn": null
    },
    {
        "value": 164,
        "name": "Div/13 FT37 Low",
        "manufacturer": "Divided By 13",
        "basedOn": null
    },
    {
        "value": 165,
        "name": "Div/13 FT37 High",
        "manufacturer": "Divided By 13",
        "basedOn": "Divided By 13 FTR 37"
    },
    {
        "value": 166,
        "name": "Matchbox D-30",
        "manufacturer": "Matchless",
        "basedOn": "Matchless DC-30"
    },
    {
        "value": 167,
        "name": "FAS Class-A",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 168,
        "name": "USA Bass 400 1",
        "manufacturer": "Mesa",
        "basedOn": "MESA Bass 400 bass amp"
    },
    {
        "value": 169,
        "name": "USA Bass 400 2",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 170,
        "name": "Citrus Bass 200",
        "manufacturer": "Orange",
        "basedOn": "Orange AD200B bass amp"
    },
    {
        "value": 171,
        "name": "FAS Bass",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 172,
        "name": "Tremolo Lux",
        "manufacturer": "Fender",
        "basedOn": "blackface Fender Tremolux, AA763"
    },
    {
        "value": 173,
        "name": "FAS Brootalz",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 174,
        "name": "Recto1 Orange Modern",
        "manufacturer": "Mesa",
        "basedOn": "MESA Dual Rectifier, 2 channels"
    },
    {
        "value": 175,
        "name": "Angle Severe 1",
        "manufacturer": "Engl",
        "basedOn": "Engl Savage 120"
    },
    {
        "value": 176,
        "name": "Angle Severe 2",
        "manufacturer": "Engl",
        "basedOn": null
    },
    {
        "value": 177,
        "name": "USA Pre LD2 Red",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 178,
        "name": "USA Pre LD1 Red",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 179,
        "name": "Texas Star Clean",
        "manufacturer": "Mesa",
        "basedOn": "MESA Lone Star Classic"
    },
    {
        "value": 180,
        "name": "AC-20 12AX7 Treble",
        "manufacturer": "Morgan",
        "basedOn": null
    },
    {
        "value": 181,
        "name": "Vibrato Verb AA",
        "manufacturer": "Fender",
        "basedOn": "1964 blackface Fender Vibroverb, AA763"
    },
    {
        "value": 182,
        "name": "Vibrato Verb AB",
        "manufacturer": "Fender",
        "basedOn": "Fender Vibroverb, AB763"
    },
    {
        "value": 183,
        "name": "Carol-Ann Tucana Lead",
        "manufacturer": "Carol-Ann",
        "basedOn": null
    },
    {
        "value": 184,
        "name": "JR Blues Fat",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 185,
        "name": "Solo 88 Lead",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 186,
        "name": "Brit AFS100 1",
        "manufacturer": "Marshall",
        "basedOn": "Marshall AFD100SCE"
    },
    {
        "value": 187,
        "name": "Brit AFS100 2",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 188,
        "name": "Class-A 30W Hot",
        "manufacturer": "Vox",
        "basedOn": null
    },
    {
        "value": 189,
        "name": "Dizzy V4 Silver 3",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 190,
        "name": "Dizzy V4 Silver 2",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 191,
        "name": "Dizzy V4 Silver 4",
        "manufacturer": "Diezel",
        "basedOn": null
    },
    {
        "value": 192,
        "name": "1959SLP Normal",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 193,
        "name": "1959SLP Treble",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 194,
        "name": "1959SLP Jumped",
        "manufacturer": "Marshall",
        "basedOn": "100W Marshall Super Lead Plexi 1959 reissue"
    },
    {
        "value": 195,
        "name": "FAS Modern III",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 196,
        "name": "ODS-100 Ford PAB Mid",
        "manufacturer": "Dumble",
        "basedOn": null
    },
    {
        "value": 197,
        "name": "Mr Z Highway 66",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 198,
        "name": "6G4 Super",
        "manufacturer": "Fender",
        "basedOn": "1960 brownface Fender Super, 6G4"
    },
    {
        "value": 199,
        "name": "6G12 Concert",
        "manufacturer": "Fender",
        "basedOn": "1960 brownface Fender Concert, 6G12"
    },
    {
        "value": 200,
        "name": "65 Bassguy Bass",
        "manufacturer": "Fender",
        "basedOn": "1965 blackface Fender Bassman head, AB165"
    },
    {
        "value": 201,
        "name": "Vibra-King Fat",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 202,
        "name": "Spawn Q-Rod OD1-1",
        "manufacturer": "Splawn",
        "basedOn": "Splawn Quickrod"
    },
    {
        "value": 203,
        "name": "Spawn Q-Rod OD1-2",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 204,
        "name": "Spawn Q-Rod OD1-3",
        "manufacturer": "Splawn",
        "basedOn": null
    },
    {
        "value": 205,
        "name": "Carol-Ann Tucana Clean",
        "manufacturer": "Carol-Ann",
        "basedOn": "Carol-Ann Tucana 3"
    },
    {
        "value": 206,
        "name": "Brit JVM OD1 Red",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 207,
        "name": "Brit JVM OD2 Red",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 208,
        "name": "Cameron CCV 1B",
        "manufacturer": "Cameron",
        "basedOn": null
    },
    {
        "value": 209,
        "name": "Cameron CCV 2B",
        "manufacturer": "Cameron",
        "basedOn": null
    },
    {
        "value": 210,
        "name": "Cameron CCV 2C",
        "manufacturer": "Cameron",
        "basedOn": null
    },
    {
        "value": 211,
        "name": "Cameron CCV 2D",
        "manufacturer": "Cameron",
        "basedOn": null
    },
    {
        "value": 212,
        "name": "Friedman Small Box",
        "manufacturer": "Friedman",
        "basedOn": "Friedman Smallbox"
    },
    {
        "value": 213,
        "name": "5153 50W Blue",
        "manufacturer": "EVH",
        "basedOn": null
    },
    {
        "value": 214,
        "name": "Div/13 CJ Boost",
        "manufacturer": "Divided By 13",
        "basedOn": null
    },
    {
        "value": 215,
        "name": "USA MK IIC+ Deep",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 216,
        "name": "USA MK IIC+ Deep Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 217,
        "name": "5F8 Tweed Bright",
        "manufacturer": "Fender",
        "basedOn": "Keith Urban's 1959 narrow-panel high-power Fender Tweed Twin, 5F8"
    },
    {
        "value": 218,
        "name": "Double Verb Silverface",
        "manufacturer": "Fender",
        "basedOn": "1971 silverface Fender Twin Reverb"
    },
    {
        "value": 219,
        "name": "Vibrato Verb Custom",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 220,
        "name": "JMPre-1 OD1",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 221,
        "name": "JMPre-1 OD2",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 222,
        "name": "JMPre-1 OD1 Bass Shift",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 223,
        "name": "JMPre-1 OD2 Bass Shift",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 224,
        "name": "Deluxe Verb Normal",
        "manufacturer": "Fender",
        "basedOn": "1965 blackface Fender Deluxe Reverb, AB763"
    },
    {
        "value": 225,
        "name": "Double Verb Normal",
        "manufacturer": "Fender",
        "basedOn": "1966 blackface Fender Twin Reverb"
    },
    {
        "value": 226,
        "name": "Super Verb Normal",
        "manufacturer": "Fender",
        "basedOn": "1964 Fender Super Reverb, AB763"
    },
    {
        "value": 227,
        "name": "Bludojai Lead",
        "manufacturer": "Bludotone",
        "basedOn": null
    },
    {
        "value": 228,
        "name": "Plexi 50W 6550",
        "manufacturer": "Marshall",
        "basedOn": "1972 50W Marshall Plexi"
    },
    {
        "value": 229,
        "name": "FAS Hot Rod",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 230,
        "name": "PVH 6160+ Crunch",
        "manufacturer": "Peavey",
        "basedOn": null
    },
    {
        "value": 231,
        "name": "PVH 6160+ Clean",
        "manufacturer": "Peavey",
        "basedOn": "Peavey 6505+ / EVH 5150-II"
    },
    {
        "value": 232,
        "name": "Solo 88 Clean",
        "manufacturer": "Soldano",
        "basedOn": "Soldano X88R preamp"
    },
    {
        "value": 233,
        "name": "Class-A 30W Bright",
        "manufacturer": "Vox",
        "basedOn": null
    },
    {
        "value": 234,
        "name": "Plexi 50W High 2",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 235,
        "name": "Spawn Nitrous 1",
        "manufacturer": "Splawn",
        "basedOn": "Splawn Nitro"
    },
    {
        "value": 236,
        "name": "Ruby Rocket",
        "manufacturer": "Ruby",
        "basedOn": "Paul Ruby Rocket"
    },
    {
        "value": 237,
        "name": "AC-20 12AX7 Bass",
        "manufacturer": "Morgan",
        "basedOn": "Morgan AC20 Deluxe"
    },
    {
        "value": 238,
        "name": "Plexi 100W 1970",
        "manufacturer": "Marshall",
        "basedOn": "1970 100W Marshall Plexi"
    },
    {
        "value": 239,
        "name": "JS410 Lead Orange",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 240,
        "name": "JS410 Lead Red",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 241,
        "name": "JS410 Crunch Orange",
        "manufacturer": "Marshall",
        "basedOn": "Joe Satriani's Marshall JVM410HJS"
    },
    {
        "value": 242,
        "name": "JS410 Crunch Red",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 243,
        "name": "Friedman BE V2",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 244,
        "name": "Friedman HBE V2",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 245,
        "name": "Dweezil's Bassguy",
        "manufacturer": "Fender",
        "basedOn": "Dweezil Zappa's 1965 blackface Fender Bassman, AB165"
    },
    {
        "value": 246,
        "name": "Friedman BE V3",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 247,
        "name": "Friedman HBE V3",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 248,
        "name": "USA MK IIC++",
        "manufacturer": "Mesa",
        "basedOn": "custom model of MESA/Boogie IIC+"
    },
    {
        "value": 249,
        "name": "Legend 100 II",
        "manufacturer": "Carvin",
        "basedOn": "Carvin Legacy VL300"
    },
    {
        "value": 250,
        "name": "Capt Hook 2B",
        "manufacturer": "Hook",
        "basedOn": null
    },
    {
        "value": 251,
        "name": "Capt Hook 3B",
        "manufacturer": "Hook",
        "basedOn": null
    },
    {
        "value": 252,
        "name": "Capt Hook 2A",
        "manufacturer": "Hook",
        "basedOn": null
    },
    {
        "value": 253,
        "name": "Capt Hook 3A",
        "manufacturer": "Hook",
        "basedOn": null
    },
    {
        "value": 254,
        "name": "Capt Hook 1A",
        "manufacturer": "Hook",
        "basedOn": "Hook Captain 34"
    },
    {
        "value": 255,
        "name": "Capt Hook 1B",
        "manufacturer": "Hook",
        "basedOn": null
    },
    {
        "value": 256,
        "name": "Dirty Shirley 2",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 257,
        "name": "Brit 800 #34",
        "manufacturer": "Marshall",
        "basedOn": "50W Marshall JCM 800 with Santiago #34 modifications"
    },
    {
        "value": 258,
        "name": "5F1 Tweed EC",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 259,
        "name": "Friedman BE V1 Fat",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 260,
        "name": "Friedman HBE V1 Fat",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 261,
        "name": "Plexi 2204",
        "manufacturer": "Marshall",
        "basedOn": "1981 50W Marshall JMP 2204"
    },
    {
        "value": 262,
        "name": "Friedman HBE C45",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 263,
        "name": "Porta-Bass",
        "manufacturer": "Ampeg",
        "basedOn": "Ampeg Portaflex bass amp"
    },
    {
        "value": 264,
        "name": "SV Bass 1",
        "manufacturer": "Ampeg",
        "basedOn": "Ampeg SVT bass amp"
    },
    {
        "value": 265,
        "name": "FAS Skull Crusher",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 266,
        "name": "USA JP IIC+ Red",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 267,
        "name": "USA JP IIC+ Yellow",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 268,
        "name": "USA JP IIC+ Green",
        "manufacturer": "Mesa",
        "basedOn": "MESA/Boogie JP-2C"
    },
    {
        "value": 269,
        "name": "Wrecker Express Bright",
        "manufacturer": "Trainwreck",
        "basedOn": null
    },
    {
        "value": 270,
        "name": "Wrecker Liverpool Bright",
        "manufacturer": "Trainwreck",
        "basedOn": null
    },
    {
        "value": 271,
        "name": "Matchbox D-30 EF86",
        "manufacturer": "Matchless",
        "basedOn": null
    },
    {
        "value": 272,
        "name": "FAS Express",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 273,
        "name": "Triple Crest 2",
        "manufacturer": "Mesa",
        "basedOn": "MESA Triple Crown TC-100"
    },
    {
        "value": 274,
        "name": "Triple Crest 3",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 275,
        "name": "PVH 6160+ Crunch Bright",
        "manufacturer": "Peavey",
        "basedOn": null
    },
    {
        "value": 276,
        "name": "PVH 6160+ Clean Bright",
        "manufacturer": "Peavey",
        "basedOn": null
    },
    {
        "value": 277,
        "name": "Plexi 50W 6CA7",
        "manufacturer": "Marshall",
        "basedOn": "50W Marshall Plexi"
    },
    {
        "value": 278,
        "name": "Solo 99 Lead Bright",
        "manufacturer": "Soldano",
        "basedOn": null
    },
    {
        "value": 279,
        "name": "Archean",
        "manufacturer": "PRS",
        "basedOn": "100W PRS Archon"
    },
    {
        "value": 280,
        "name": "Archean Bright",
        "manufacturer": "PRS",
        "basedOn": null
    },
    {
        "value": 281,
        "name": "Archean Clean",
        "manufacturer": "PRS",
        "basedOn": null
    },
    {
        "value": 282,
        "name": "59 Bassguy Jumped",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 283,
        "name": "Deluxe Tweed",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 284,
        "name": "USA JP IIC+ Red Shred",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 285,
        "name": "USA JP IIC+ Yellow Shred",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 286,
        "name": "Friedman BE C45",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 287,
        "name": "Friedman BE 2010",
        "manufacturer": "Friedman",
        "basedOn": "Friedman BE"
    },
    {
        "value": 288,
        "name": "Friedman HBE 2010",
        "manufacturer": "Friedman",
        "basedOn": null
    },
    {
        "value": 289,
        "name": "FAS Buttery",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 290,
        "name": "59 Bassguy Normal",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 291,
        "name": "5F8 Tweed Normal",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 292,
        "name": "5F8 Tweed Jumped",
        "manufacturer": "Fender",
        "basedOn": null
    },
    {
        "value": 293,
        "name": "JMPre-1 Clean1",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 294,
        "name": "JMPre-1 Clean1 Bass Shift",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 295,
        "name": "JMPre-1 Clean2",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 296,
        "name": "JMPre-1 Clean2 Bass Shift",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 297,
        "name": "Diamante Fire",
        "manufacturer": "Diamond",
        "basedOn": "22W Diamond Del Fuego"
    },
    {
        "value": 298,
        "name": "PVH 6160 Block Crunch",
        "manufacturer": "Peavey",
        "basedOn": null
    },
    {
        "value": 299,
        "name": "Plexi Studio 20",
        "manufacturer": "Marshall",
        "basedOn": "Marshall SV20H"
    },
    {
        "value": 300,
        "name": "Plexi 50W 6CA7 Jumped",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 301,
        "name": "Herbie MK3",
        "manufacturer": "Diezel",
        "basedOn": "Diezel Herbert MKIII"
    },
    {
        "value": 302,
        "name": "59 Bassguy RI Jumped",
        "manufacturer": "Fender",
        "basedOn": "Fender 59 Bassman LTD Vintage Reissue"
    },
    {
        "value": 303,
        "name": "Revv Gen Purple 1",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 304,
        "name": "Revv Gen Purple 2",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 305,
        "name": "Revv Gen Purple 3",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 306,
        "name": "Revv Gen Red 1",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 307,
        "name": "Revv Gen Red 2",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 308,
        "name": "Revv Gen Red 3",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 309,
        "name": "Revv Gen Green 1",
        "manufacturer": "Revv",
        "basedOn": "REVV GENERATOR 120 MKIII"
    },
    {
        "value": 310,
        "name": "Revv Gen Green 2",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 311,
        "name": "Revv Gen Green 3",
        "manufacturer": "Revv",
        "basedOn": null
    },
    {
        "value": 312,
        "name": "JS410 Lead Green",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 313,
        "name": "5153 100W Stealth Blue",
        "manufacturer": "EVH",
        "basedOn": "EVH 5150III 100S 100W"
    },
    {
        "value": 314,
        "name": "Brit 800 2203 High",
        "manufacturer": "Marshall",
        "basedOn": "100W Marshall JCM 800 2203 JMP"
    },
    {
        "value": 315,
        "name": "5153 100W Stealth Green",
        "manufacturer": "EVH",
        "basedOn": null
    },
    {
        "value": 316,
        "name": "5153 100W Stealth Red",
        "manufacturer": "EVH",
        "basedOn": null
    },
    {
        "value": 317,
        "name": "USA MK V Green",
        "manufacturer": "Mesa",
        "basedOn": "MESA/Boogie Mark V"
    },
    {
        "value": 318,
        "name": "Brit 800 2204 Low",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 319,
        "name": "Brit 800 2203 Low",
        "manufacturer": "Marshall",
        "basedOn": null
    },
    {
        "value": 320,
        "name": "USA MK V Red IIC+",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 321,
        "name": "USA MK V Red IIC+ Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 322,
        "name": "USA MK V Red MKIV",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 323,
        "name": "USA MK V Red MKIV Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 324,
        "name": "USA MK V Red XT",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 325,
        "name": "USA MK V Red XT Bright",
        "manufacturer": "Mesa",
        "basedOn": null
    },
    {
        "value": 326,
        "name": "Class-A 30W Brilliant",
        "manufacturer": "Vox",
        "basedOn": null
    },
    {
        "value": 327,
        "name": "FAS Stealth Blue",
        "manufacturer": "FAS",
        "basedOn": "custom model"
    },
    {
        "value": 328,
        "name": "Brit 800 Studio 20",
        "manufacturer": "Marshall",
        "basedOn": "Marshall Studio Classic SC20H"
    },
    {
        "value": 329,
        "name": "Supro Black Magick",
        "manufacturer": "Supro",
        "basedOn": "Supro 1695T Black Magick"
    },
    {
        "value": 330,
        "name": "Deluxe 6G3",
        "manufacturer": "Fender",
        "basedOn": "brownface Fender Deluxe, 6G3"
    }
];
const CAB_ROSTER = [
    {
        "value": 0,
        "name": "1x8 5F1 TWEED",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "1x8 PRINCETONE",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "1x10 BF PRINCETONE",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "1x10 METRO BLUES",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "1x10 SF PRINCETONE",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "1x12 AC20",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "1x12 BLACK MAGICK",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "1x12 CAR AMBLER",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "1x12 DELUXE TWEED",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 9,
        "name": "1x12 DELUXE VERB",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 10,
        "name": "1x12 DIV13 CJ11",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 11,
        "name": "1x12 G12T-100",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 12,
        "name": "1x12 HOT KITTY",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 13,
        "name": "1x12 JR BLUES",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 14,
        "name": "1x12 NUCLEAR TONE",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 15,
        "name": "1x12 SCHOLZ",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 16,
        "name": "1x12 TWEED 20112",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 17,
        "name": "1x12 VIBRATO LUX",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 18,
        "name": "1x15 HEART KEY",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 19,
        "name": "1x15 PORTABASS",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 20,
        "name": "1x15 VIBROVERB",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 21,
        "name": "2x10 HEART KEY",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 22,
        "name": "2x10 SUPER 6G4",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 23,
        "name": "2x12 5153 STEALTH",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 24,
        "name": "2x12 65 BASSGUY",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 25,
        "name": "2x12 CHIEFMAN",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 26,
        "name": "2x12 CLASS-A 30W",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 27,
        "name": "2x12 DOUBLE VERB",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 28,
        "name": "2x12 LEAD 80",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 29,
        "name": "2x12 TEXAS STAR",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 30,
        "name": "4x10 BASSGUY RI",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 31,
        "name": "4x12 1960TV",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 32,
        "name": "4x12 5153",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 33,
        "name": "4x12 5153 STEALTH",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 34,
        "name": "4x12 CITRUS",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 35,
        "name": "4x12 FRIEDMAN GB",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 36,
        "name": "4x12 FRIEDMAN V30",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 37,
        "name": "4x12 LERXST",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 38,
        "name": "4x12 RECTO SLANT",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 39,
        "name": "4x12 RECTO STRAIGHT",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 40,
        "name": "4x12 RUMBLE EV12L",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 41,
        "name": "4x12 RUMBLE EV12S",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 42,
        "name": "4x12 SOLO 100",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 43,
        "name": "4x12 USA MC90",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 44,
        "name": "8x10 SV BASS",
        "manufacturer": null,
        "basedOn": null
    }
];
const COMP_ROSTER = [
    {
        "value": 0,
        "name": "Modern VCA Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "Econo-Dyno-Comp",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "Dynami-Comp Modern",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "Dynamics Processor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "Optical Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "Vari-Mu Tube Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "Analog Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "Dynami-Comp Classic",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "JFET Studio Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 9,
        "name": "VCA FF Sustainer",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 10,
        "name": "VCA Bus Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 11,
        "name": "VCA FB Sustainer",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 12,
        "name": "Compander",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 13,
        "name": "Classic VCA Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 14,
        "name": "Analog Sustainer",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 15,
        "name": "JFET Pedal Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 16,
        "name": "Rockguy Compressor",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 17,
        "name": "Dynami-Comp Soft",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 18,
        "name": "Citrus Juicer",
        "manufacturer": null,
        "basedOn": null
    }
];
const DELAY_ROSTER = [
    {
        "value": 0,
        "name": "Digital Mono",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "Digital Stereo",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "Analog Mono",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "Analog Stereo",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "Mono Tape",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "Stereo Tape",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "Ping-Pong",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "Dual Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "Reverse Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 9,
        "name": "Sweep Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 10,
        "name": "Ducking Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 11,
        "name": "Vintage Digital",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 12,
        "name": "2290 w/ Modulation",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 13,
        "name": "Ambient Stereo",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 14,
        "name": "Deluxe Mind Guy",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 15,
        "name": "Mono BBD",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 16,
        "name": "Stereo BBD",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 17,
        "name": "Lo-Fi Tape",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 18,
        "name": "Stereo Mind Guy",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 19,
        "name": "Graphite Copy Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 20,
        "name": "DM-Two Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 21,
        "name": "Worn Tape",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 22,
        "name": "Pan Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 23,
        "name": "Stereo Trem Delay",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 24,
        "name": "Wandering Delays",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 25,
        "name": "Dual Head Tape",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 26,
        "name": "Surround Delay",
        "manufacturer": null,
        "basedOn": null
    }
];
const DRIVE_ROSTER = [
    {
        "value": 0,
        "name": "Rat Distortion",
        "manufacturer": null,
        "basedOn": "Pro Co RAT"
    },
    {
        "value": 1,
        "name": "PI Fuzz",
        "manufacturer": null,
        "basedOn": "Electro-Harmonix Big Muff Pi, current"
    },
    {
        "value": 2,
        "name": "Tube Drive 3-Knob",
        "manufacturer": null,
        "basedOn": "Butler Tube Driver"
    },
    {
        "value": 3,
        "name": "Super OD",
        "manufacturer": null,
        "basedOn": "BOSS SD-1 Super OverDrive"
    },
    {
        "value": 4,
        "name": "Treble Boost",
        "manufacturer": null,
        "basedOn": "silicon treble booster circuit"
    },
    {
        "value": 5,
        "name": "Mid Boost",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 6,
        "name": "T808 OD",
        "manufacturer": null,
        "basedOn": "Ibanez TS-808 Tube Screamer"
    },
    {
        "value": 7,
        "name": "Fat Rat",
        "manufacturer": null,
        "basedOn": "modded Pro Co RAT with LED clipping"
    },
    {
        "value": 8,
        "name": "T808 Mod",
        "manufacturer": null,
        "basedOn": "modded Ibanez TS-808 Tube Screamer"
    },
    {
        "value": 9,
        "name": "Octave Distortion",
        "manufacturer": null,
        "basedOn": "Tycobrahe Octavia"
    },
    {
        "value": 10,
        "name": "Plus Distortion",
        "manufacturer": null,
        "basedOn": "Distortion +"
    },
    {
        "value": 11,
        "name": "Hard Fuzz",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 12,
        "name": "FET Boost",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 13,
        "name": "Tape Distortion",
        "manufacturer": null,
        "basedOn": "tape distortion"
    },
    {
        "value": 14,
        "name": "Full OD",
        "manufacturer": null,
        "basedOn": "Fulltone Full-Drive 2"
    },
    {
        "value": 15,
        "name": "Blues OD",
        "manufacturer": null,
        "basedOn": "Marshall Bluesbreaker Mk1"
    },
    {
        "value": 16,
        "name": "Shred Distortion",
        "manufacturer": null,
        "basedOn": "Marshall Shredmaster"
    },
    {
        "value": 17,
        "name": "M-Zone Distortion",
        "manufacturer": null,
        "basedOn": "BOSS MT-2 Metal Zone"
    },
    {
        "value": 18,
        "name": "Bender Fuzz",
        "manufacturer": null,
        "basedOn": "Sola Sound / Vox Tone Bender"
    },
    {
        "value": 19,
        "name": "BB Pre",
        "manufacturer": null,
        "basedOn": "Xotic BB preamp"
    },
    {
        "value": 20,
        "name": "Master Fuzz",
        "manufacturer": null,
        "basedOn": "Gibson Maestro Fuzz-Tone FZ-1A"
    },
    {
        "value": 21,
        "name": "Face Fuzz",
        "manufacturer": null,
        "basedOn": "Dallas-Arbiter Fuzz Face"
    },
    {
        "value": 22,
        "name": "Bit Crusher",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 23,
        "name": "Eternal Love",
        "manufacturer": null,
        "basedOn": "Lovepedal Eternity"
    },
    {
        "value": 24,
        "name": "Esoteric ACB",
        "manufacturer": null,
        "basedOn": "Xotic AC Booster"
    },
    {
        "value": 25,
        "name": "Esoteric RCB",
        "manufacturer": null,
        "basedOn": "Xotic RC Booster v1"
    },
    {
        "value": 26,
        "name": "Zen Master",
        "manufacturer": null,
        "basedOn": "Hermida Zendrive"
    },
    {
        "value": 27,
        "name": "Tube Drive 4-Knob",
        "manufacturer": null,
        "basedOn": "Butler Tube Driver"
    },
    {
        "value": 28,
        "name": "FAS LED-Drive",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 29,
        "name": "SDD Preamp",
        "manufacturer": null,
        "basedOn": "Korg SDD-3000 preamp"
    },
    {
        "value": 30,
        "name": "FET Preamp",
        "manufacturer": null,
        "basedOn": "possibly based on the BOSS FA-1 FET Amplifier"
    },
    {
        "value": 31,
        "name": "Suhr Riot Ge (R)",
        "manufacturer": null,
        "basedOn": "R) (Suhr Riot"
    },
    {
        "value": 32,
        "name": "Micro Boost",
        "manufacturer": null,
        "basedOn": "MXR Micro Amp"
    },
    {
        "value": 33,
        "name": "FAS Boost",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 34,
        "name": "Timothy Mid",
        "manufacturer": null,
        "basedOn": "Paul Cochrane Timmy V4"
    },
    {
        "value": 35,
        "name": "Shimmer Drive",
        "manufacturer": null,
        "basedOn": "custom model"
    },
    {
        "value": 36,
        "name": "Blackglass 7K",
        "manufacturer": null,
        "basedOn": "Darkglass Microtubes B7K"
    },
    {
        "value": 37,
        "name": "Suhr Riot LED (L)",
        "manufacturer": null,
        "basedOn": "L) (Suhr Riot"
    },
    {
        "value": 38,
        "name": "Timothy Up",
        "manufacturer": null,
        "basedOn": "Paul Cochrane Timmy V4"
    },
    {
        "value": 39,
        "name": "Tone of Kings",
        "manufacturer": null,
        "basedOn": "Analog Man King of Tone"
    },
    {
        "value": 40,
        "name": "Heartpedal 11",
        "manufacturer": null,
        "basedOn": "Lovepedal OD11 / Amp Eleven"
    },
    {
        "value": 41,
        "name": "Jam Ray",
        "manufacturer": null,
        "basedOn": "Venuram Jan Ray"
    },
    {
        "value": 42,
        "name": "Suhr Riot LED/Si (M)",
        "manufacturer": null,
        "basedOn": "M) (Suhr Riot"
    },
    {
        "value": 43,
        "name": "OD 250",
        "manufacturer": null,
        "basedOn": "DOD Overdrive Preamp 250: reissue"
    },
    {
        "value": 44,
        "name": "Timothy Down",
        "manufacturer": null,
        "basedOn": "Paul Cochrane Timmy V4"
    },
    {
        "value": 45,
        "name": "TS9DX +",
        "manufacturer": null,
        "basedOn": "Ibanez TS9DX Turbo Tube Screamer"
    },
    {
        "value": 46,
        "name": "Box o' Crunch",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 47,
        "name": "OD 250 Gray",
        "manufacturer": null,
        "basedOn": "DOD Overdrive Preamp 250: original"
    },
    {
        "value": 48,
        "name": "Horizon Precision Drive",
        "manufacturer": null,
        "basedOn": "Horizon Devices Precision Drive"
    },
    {
        "value": 49,
        "name": "Compulsion Distortion LP",
        "manufacturer": null,
        "basedOn": "Fulltone OCD"
    },
    {
        "value": 50,
        "name": "Hoodoo Drive",
        "manufacturer": null,
        "basedOn": "Voodoo Lab Overdrive"
    },
    {
        "value": 51,
        "name": "Compulsion Distortion HP",
        "manufacturer": null,
        "basedOn": "Fulltone OCD"
    },
    {
        "value": 52,
        "name": "TS9DX Hot",
        "manufacturer": null,
        "basedOn": "Ibanez TS9DX Turbo Tube Screamer"
    },
    {
        "value": 53,
        "name": "DS1 Distortion",
        "manufacturer": null,
        "basedOn": "BOSS DS-1 Distortion"
    },
    {
        "value": 54,
        "name": "DS1 Distortion Mod",
        "manufacturer": null,
        "basedOn": "modded BOSS DS-1 Distortion"
    },
    {
        "value": 55,
        "name": "MCMLXXXI Drive",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 56,
        "name": "Sonic Drive",
        "manufacturer": null,
        "basedOn": "Maxon/Ibanez SD-9 Sonic Distortion"
    },
    {
        "value": 57,
        "name": "Valve Screamer VS9",
        "manufacturer": null,
        "basedOn": "Ibanez TS9 Tube Screamer"
    },
    {
        "value": 58,
        "name": "Maxoff 808",
        "manufacturer": null,
        "basedOn": "Maxon OD-808"
    },
    {
        "value": 59,
        "name": "Klone Chiron",
        "manufacturer": null,
        "basedOn": "Klon Centaur / KTR"
    },
    {
        "value": 60,
        "name": "Esoteric Bass RCB",
        "manufacturer": null,
        "basedOn": "Xotic Bass RC Booster"
    },
    {
        "value": 61,
        "name": "BB Pre AT",
        "manufacturer": null,
        "basedOn": "Xotic BB preamp AT"
    },
    {
        "value": 62,
        "name": "Griddle Cake",
        "manufacturer": null,
        "basedOn": "Crowther Hot Cake"
    },
    {
        "value": 63,
        "name": "Bosom Boost",
        "manufacturer": null,
        "basedOn": "Friedman Buxom Boost"
    },
    {
        "value": 64,
        "name": "OD-One Overdrive",
        "manufacturer": null,
        "basedOn": "BOSS OD-1 Over Drive"
    },
    {
        "value": 65,
        "name": "Nobelium OVD-1",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 66,
        "name": "Sunrise Splendor Hi-Cut",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 67,
        "name": "Gauss Drive",
        "manufacturer": null,
        "basedOn": "Mesa Flux-Drive"
    },
    {
        "value": 68,
        "name": "Sunrise Splendor",
        "manufacturer": null,
        "basedOn": "JHS Pedals Morning Glory V4"
    },
    {
        "value": 69,
        "name": "Integral Pre",
        "manufacturer": null,
        "basedOn": "TC Electronics Integrated Preamp"
    },
    {
        "value": 70,
        "name": "PI Fuzz - Triangle",
        "manufacturer": null,
        "basedOn": "Electro-Harmonix 1971 Big Muff Pi Triangle"
    },
    {
        "value": 71,
        "name": "PI Fuzz - Ram's Head",
        "manufacturer": null,
        "basedOn": "Electro-Harmonix '70s Big Muff Pi Ram's Head"
    },
    {
        "value": 72,
        "name": "Colortone Booster",
        "manufacturer": null,
        "basedOn": "Colorsound Power Boost"
    },
    {
        "value": 73,
        "name": "Colortone OD",
        "manufacturer": null,
        "basedOn": "Colorsound Overdriver"
    },
    {
        "value": 74,
        "name": "MOSFET Distortion",
        "manufacturer": null,
        "basedOn": "Ibanez MT10 Mostortion"
    },
    {
        "value": 75,
        "name": "PI Fuzz - Russian",
        "manufacturer": null,
        "basedOn": "Electro-Harmonix Russian Big Muff Pi"
    },
    {
        "value": 76,
        "name": "Super Fuzz",
        "manufacturer": null,
        "basedOn": "Univox Super-Fuzz"
    },
    {
        "value": 77,
        "name": "Tube Drive 5-Knob",
        "manufacturer": null,
        "basedOn": "Butler Tube Driver / Dean Markley Overlord"
    },
    {
        "value": 78,
        "name": "77 Custom OD",
        "manufacturer": null,
        "basedOn": "MXR M77 Custom Badass Modified O.D."
    },
    {
        "value": 79,
        "name": "Angry Chuck",
        "manufacturer": null,
        "basedOn": "JHS Angry Charlie V3"
    },
    {
        "value": 80,
        "name": "Guardian Photon Speed",
        "manufacturer": null,
        "basedOn": "Greer Lightspeed"
    },
    {
        "value": 81,
        "name": "Paradigm Shifter",
        "manufacturer": null,
        "basedOn": "Barber Electronics Gain Changer"
    },
    {
        "value": 82,
        "name": "PI Fuzz - Bass",
        "manufacturer": null,
        "basedOn": "Electro-Harmonix Deluxe Bass Big Muff"
    },
    {
        "value": 83,
        "name": "NoAmp Bass DI",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 84,
        "name": "NoAmp Bass Pre",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 85,
        "name": "Royal Bass DI",
        "manufacturer": null,
        "basedOn": "Noble Bass Preamp DI"
    }
];
const GEQ_ROSTER = [
    {
        "value": 0,
        "name": "10 Band Constant Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "8 Band Constant Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "7 Band Constant Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "5 Band Constant Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "10 Band Variable Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "8 Band Variable Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "7 Band Variable Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "5 Band Variable Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "5 Band Passive",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 9,
        "name": "4 Band Passive",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 10,
        "name": "3 Band Passive",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 11,
        "name": "3 Band Console",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 12,
        "name": "10 Band 2/3 Oct Const Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 13,
        "name": "10 Band 2/3 Oct Var Q",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 14,
        "name": "5 Band Mark",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 15,
        "name": "4 Band JMPRE-1",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 16,
        "name": "7 Band Pedal",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 17,
        "name": "7 Band Bass Pedal",
        "manufacturer": null,
        "basedOn": null
    }
];
const REVERB_ROSTER = [
    {
        "value": 0,
        "name": "Small Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "Medium Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "Large Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "Small Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "Medium Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "Large Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "Small Chamber",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "Medium Chamber",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "Large Chamber",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 9,
        "name": "Small Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 10,
        "name": "Medium Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 11,
        "name": "Large Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 12,
        "name": "St. George's Church",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 13,
        "name": "St. Albans Cathedral",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 14,
        "name": "York Minster Cathedral",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 15,
        "name": "Small Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 16,
        "name": "Medium Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 17,
        "name": "Large Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 18,
        "name": "Cavern",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 19,
        "name": "Stone Quarry",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 20,
        "name": "Studio",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 21,
        "name": "Ambience",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 22,
        "name": "Concert Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 23,
        "name": "Large Deep Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 24,
        "name": "Recording Studio C",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 25,
        "name": "North Church",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 26,
        "name": "South Church",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 27,
        "name": "London Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 28,
        "name": "Sun Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 29,
        "name": "Huge Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 30,
        "name": "Drum Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 31,
        "name": "Hallway",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 32,
        "name": "Tunnel",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 33,
        "name": "Deep Chamber",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 34,
        "name": "Large Wooden Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 35,
        "name": "Gymnasium",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 36,
        "name": "Asylum Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 37,
        "name": "Deep Space",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 38,
        "name": "Recording Studio A",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 39,
        "name": "Large Tiled Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 40,
        "name": "Vocal Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 41,
        "name": "Wide Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 42,
        "name": "Mechanic's Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 43,
        "name": "Chorus Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 44,
        "name": "Ice Castle",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 45,
        "name": "Music Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 46,
        "name": "Symphony Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 47,
        "name": "Cirrocumulus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 48,
        "name": "Cumulonimbus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 49,
        "name": "Nimbostratus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 50,
        "name": "Stratocumulus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 51,
        "name": "Deluxe Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 52,
        "name": "Opera House",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 53,
        "name": "Colosseum",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 54,
        "name": "Sagittarius",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 55,
        "name": "Gemini",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 56,
        "name": "Capricorn",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 57,
        "name": "Aquarius",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 58,
        "name": "Andromeda",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 59,
        "name": "Pegasus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 60,
        "name": "Centaurus",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 61,
        "name": "Ursa Major",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 62,
        "name": "Pleiades",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 63,
        "name": "Echo Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 64,
        "name": "Echo Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 65,
        "name": "Echo Room",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 66,
        "name": "Tube Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 67,
        "name": "Studio Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 68,
        "name": "Vibrato-King Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 69,
        "name": "British Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 70,
        "name": "Fields of Pyrite",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 71,
        "name": "Gold Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 72,
        "name": "Echo Pitch Plate",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 73,
        "name": "Marble Hall",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 74,
        "name": "Mausoleum",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 75,
        "name": "Nashville Church",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 76,
        "name": "Warehouse",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 77,
        "name": "Lush Spring",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 78,
        "name": "Vibrato-King Custom Spring",
        "manufacturer": null,
        "basedOn": null
    }
];
const WAH_ROSTER = [
    {
        "value": 0,
        "name": "FAS Wah",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 1,
        "name": "Clyde",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 2,
        "name": "Cry Babe",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 3,
        "name": "VX846",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 4,
        "name": "Color-Tone",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 5,
        "name": "Funk Wah",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 6,
        "name": "Mortal",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 7,
        "name": "VX845",
        "manufacturer": null,
        "basedOn": null
    },
    {
        "value": 8,
        "name": "Paragon",
        "manufacturer": null,
        "basedOn": null
    }
];
const FM3_ROSTERS = {
    amp: AMP_ROSTER,
    cab: CAB_ROSTER,
    comp: COMP_ROSTER,
    delay: DELAY_ROSTER,
    drive: DRIVE_ROSTER,
    geq: GEQ_ROSTER,
    reverb: REVERB_ROSTER,
    wah: WAH_ROSTER
};

return {FM3_ROSTERS}})()
const {TYPE_BINARY_IDS}=(()=>{
const TYPE_BINARY_IDS = {
    Amp: {
        0: "59 Bassguy Bright",
        1: "65 Bassguy Normal",
        2: "Vibrato Verb",
        3: "Deluxe Verb Vibrato",
        4: "Double Verb Vibrato",
        5: "JR Blues",
        6: "Class-A 15W TB",
        7: "Class-A 30W",
        8: "Class-A 30W TB",
        9: "Brit JM45",
        10: "Plexi 50W Normal",
        11: "Plexi 50W High 1",
        13: "1987X Treble",
        14: "Brit 800 2204 High",
        15: "Brit Super",
        16: "Hipower Normal",
        17: "Hipower Brilliant",
        18: "USA MK IV Rhythm 1",
        19: "USA Pre Clean",
        20: "USA MK IV Rhythm 2",
        22: "USA MK IIC+ Bright",
        23: "USA MK IV Lead",
        24: "USA MK IV Lead Bright",
        25: "Recto2 Orange Vintage",
        26: "Recto2 Orange Modern",
        27: "Recto2 Red Vintage",
        28: "Recto2 Red Modern",
        29: "Euro Blue",
        30: "Euro Red",
        31: "Shiver Clean",
        32: "Shiver Lead",
        33: "Euro Uber",
        34: "Solo 99 Clean",
        35: "Solo 100 Rhythm",
        36: "Solo 100 Lead",
        37: "Friedman BE V1",
        38: "Friedman HBE V1",
        39: "PVH 6160 Block Lead",
        40: "Mr Z MZ-38",
        41: "CA3+ Rhythm",
        42: "CA3+ Lead",
        43: "Wrecker Rocket",
        44: "Cornfed M50",
        45: "Carol-Ann OD-2",
        47: "Fryette D60 More",
        48: "Brit Brown",
        49: "Citrus RV50",
        50: "Jazz 120",
        51: "Energyball",
        52: "ODS-100 Clean",
        53: "ODS-100 HRM",
        54: "FAS Rhythm",
        55: "FAS Lead 1",
        56: "FAS Lead 2",
        57: "FAS Modern",
        58: "Das Metall",
        59: "Brit Pre",
        60: "Buddah DuoMaster",
        61: "Matchbox Chiefman 1",
        62: "Matchbox Chiefman 2",
        63: "Cameron CCV 1A",
        64: "Cameron CCV 2A",
        66: "Tube Pre",
        68: "Big Hair",
        69: "Solo 99 Lead",
        70: "Supertweed",
        71: "Texas Star Lead",
        72: "FAS Wreck",
        73: "Brit JVM OD1 Orange",
        74: "Brit JVM OD2 Orange",
        75: "FAS 6160",
        76: "Legend 100",
        77: "USA MK IV Lead Mid",
        78: "USA MK IV Lead Mid Bright",
        79: "Princetone 5F2",
        80: "Blankenship Leeds",
        81: "5153 100W Green",
        82: "5153 100W Blue",
        83: "5153 100W Red",
        84: "Solo 88 Rhythm",
        85: "Div/13 CJ",
        86: "Herbie CH2-",
        87: "Herbie CH2+",
        88: "Herbie CH3",
        89: "Dirty Shirley 1",
        92: "Dizzy V4 Blue 4",
        93: "Suhr Badger 18",
        94: "Suhr Badger 30",
        95: "Princetone AA964",
        96: "Supremo Trem",
        97: "Atomica Low",
        98: "Atomica High",
        99: "Deluxe Tweed Jumped",
        100: "Spawn Q-Rod OD2-1",
        101: "Spawn Q-Rod OD2-2",
        102: "Spawn Q-Rod OD2-3",
        103: "Brit Silver",
        104: "Spawn Nitrous 2",
        106: "Two Stone J35 PAB",
        107: "Fox ODS",
        108: "Hot Kitty",
        109: "Band-Commander",
        110: "Super Verb Vibrato",
        111: "Vibra-King",
        112: "Gibtone Scout",
        113: "PVH 6160+ Lead",
        114: "Solo 100 Clean",
        115: "USA Pre LD2 Green",
        116: "USA Pre LD2 Yellow",
        117: "CA3+ Clean",
        118: "Fox ODS Mid",
        119: "Brit JVM OD1 Green",
        120: "Brit JVM OD2 Green",
        121: "Vibrato Lux",
        122: "Brit 800 Mod",
        123: "Nuclear-Tone",
        124: "Bludojai Clean",
        125: "Bludojai Lead PAB",
        126: "Plexi 100W High",
        127: "Plexi 100W Normal",
        128: "Ruby Rocket Bright",
        129: "AC-20 EF86 Bass",
        130: "Princetone Reverb",
        131: "Comet Concourse",
        133: "Carol-Ann Triptik Modern",
        134: "Carol-Ann Triptik Classic",
        135: "Carol-Ann Triptik Clean",
        136: "Thordendal Vintage",
        138: "ODS-100 HRM Mid",
        139: "Euro Blue Modern",
        140: "Euro Red Modern",
        141: "Plexi 50W Jumped",
        142: "AC-20 EF86 Treble",
        144: "Hipower Jumped",
        145: "Plexi 100W Jumped",
        146: "Brit JM45 Jumped",
        147: "1987X Jumped",
        148: "Recto1 Orange Normal",
        149: "Recto1 Red",
        150: "ODS-100 Ford PAB",
        151: "Bogfish Strato",
        152: "Bogfish Brown",
        153: "5F1 Tweed",
        154: "Wrecker Express",
        155: "Two Stone J35",
        156: "ODS-100 Ford",
        158: "Car Ambler",
        159: "USA Metro Blues",
        160: "Wrecker Liverpool",
        161: "Citrus Terrier",
        162: "Citrus A30 Clean",
        163: "Citrus A30 Dirty",
        164: "Div/13 FT37 Low",
        165: "Div/13 FT37 High",
        166: "Matchbox D-30",
        167: "FAS Class-A",
        168: "USA Bass 400 1",
        172: "Tremolo Lux",
        174: "Recto1 Orange Modern",
        175: "Angle Severe 1",
        176: "Angle Severe 2",
        177: "USA Pre LD2 Red",
        178: "USA Pre LD1 Red",
        179: "Texas Star Clean",
        180: "AC-20 12AX7 Treble",
        181: "Vibrato Verb AA",
        182: "Vibrato Verb AB",
        183: "Carol-Ann Tucana Lead",
        184: "JR Blues Fat",
        185: "Solo 88 Lead",
        186: "Brit AFS100 1",
        187: "Brit AFS100 2",
        188: "Class-A 30W Hot",
        189: "Dizzy V4 Silver 3",
        190: "Dizzy V4 Silver 2",
        191: "Dizzy V4 Silver 4",
        193: "1959SLP Treble",
        194: "1959SLP Jumped",
        196: "ODS-100 Ford PAB Mid",
        197: "Mr Z Highway 66",
        199: "6G12 Concert",
        200: "65 Bassguy Bass",
        201: "Vibra-King Fat",
        202: "Spawn Q-Rod OD1-1",
        203: "Spawn Q-Rod OD1-2",
        204: "Spawn Q-Rod OD1-3",
        205: "Carol-Ann Tucana Clean",
        206: "Brit JVM OD1 Red",
        207: "Brit JVM OD2 Red",
        208: "Cameron CCV 1B",
        209: "Cameron CCV 2B",
        210: "Cameron CCV 2C",
        211: "Cameron CCV 2D",
        212: "Friedman Small Box",
        213: "5153 50W Blue",
        214: "Div/13 CJ Boost",
        216: "USA MK IIC+ Deep Bright",
        217: "5F8 Tweed Bright",
        218: "Double Verb Silverface",
        219: "Vibrato Verb Custom",
        220: "JMPre-1 OD1",
        222: "JMPre-1 OD1 Bass Shift",
        223: "JMPre-1 OD2 Bass Shift",
        224: "Deluxe Verb Normal",
        225: "Double Verb Normal",
        226: "Super Verb Normal",
        227: "Bludojai Lead",
        228: "Plexi 50W 6550",
        229: "FAS Hot Rod",
        230: "PVH 6160+ Crunch",
        231: "PVH 6160+ Clean",
        232: "Solo 88 Clean",
        234: "Plexi 50W High 2",
        235: "Spawn Nitrous 1",
        236: "Ruby Rocket",
        237: "AC-20 12AX7 Bass",
        238: "Plexi 100W 1970",
        239: "JS410 Lead Orange",
        240: "JS410 Lead Red",
        241: "JS410 Crunch Orange",
        242: "JS410 Crunch Red",
        243: "Friedman BE V2",
        244: "Friedman HBE V2",
        245: "Dweezil's Bassguy",
        246: "Friedman BE V3",
        247: "Friedman HBE V3",
        248: "USA MK IIC++",
        249: "Legend 100 II",
        250: "Capt Hook 2B",
        251: "Capt Hook 3B",
        252: "Capt Hook 2A",
        253: "Capt Hook 3A",
        254: "Capt Hook 1A",
        255: "Capt Hook 1B",
        256: "Dirty Shirley 2",
        257: "Brit 800 #34",
        258: "5F1 Tweed EC",
        259: "Friedman BE V1 Fat",
        260: "Friedman HBE V1 Fat",
        261: "Plexi 2204",
        262: "Friedman HBE C45",
        263: "Porta-Bass",
        264: "SV Bass 1",
        266: "USA JP IIC+ Red",
        267: "USA JP IIC+ Yellow",
        268: "USA JP IIC+ Green",
        269: "Wrecker Express Bright",
        270: "Wrecker Liverpool Bright",
        272: "FAS Express",
        273: "Triple Crest 2",
        274: "Triple Crest 3",
        275: "PVH 6160+ Crunch Bright",
        277: "Plexi 50W 6CA7",
        278: "Solo 99 Lead Bright",
        279: "Archean",
        280: "Archean Bright",
        281: "Archean Clean",
        282: "59 Bassguy Jumped",
        283: "Deluxe Tweed",
        284: "USA JP IIC+ Red Shred",
        285: "USA JP IIC+ Yellow Shred",
        289: "FAS Buttery",
        290: "59 Bassguy Normal",
        291: "5F8 Tweed Normal",
        292: "5F8 Tweed Jumped",
        293: "JMPre-1 Clean1",
        298: "PVH 6160 Block Crunch",
        299: "Plexi Studio 20",
        303: "Revv Gen Purple 1",
        304: "Revv Gen Purple 2",
        307: "Revv Gen Red 2",
        313: "5153 100W Stealth Blue",
        314: "Brit 800 2203 High",
        316: "5153 100W Stealth Red",
        317: "USA MK V Green",
        319: "Brit 800 2203 Low",
        320: "USA MK V Red IIC+",
        322: "USA MK V Red MKIV",
        324: "USA MK V Red XT",
        326: "Class-A 30W Brilliant",
        327: "FAS Stealth Blue",
        328: "Brit 800 Studio 20",
        329: "Supro Black Magick",
        330: "Deluxe 6G3"
    },
    Chorus: {
        0: "Digital Mono",
        1: "Digital Stereo",
        2: "Analog Mono",
        3: "Analog Stereo",
        4: "Japan CE-2",
        5: "Warm Stereo",
        6: "80'S Style",
        7: "Triangle Chorus",
        8: "8-Voice Stereo",
        9: "Tape Chorus",
        10: "Dimension 1",
        11: "Dimension 2",
        12: "Dimension 3",
        13: "4-Voice Analog",
        14: "8-Voice Analog",
        15: "Stereo Tri-Chorus",
        16: "Dual Chorus"
    },
    Comp: {
        0: "Modern VCA Compressor",
        1: "Econo-Dyno-Comp",
        2: "Dynami-Comp Modern",
        3: "Dynamics Processor",
        4: "Optical Compressor",
        5: "Vari-Mu Tube Compressor",
        6: "Analog Compressor",
        7: "Dynami-Comp Classic",
        8: "JFET Studio Compressor",
        10: "VCA Bus Compressor",
        12: "Compander",
        13: "Classic VCA Compressor",
        14: "Analog Sustainer",
        15: "JFET Pedal Compressor",
        16: "Rockguy Compressor",
        17: "Dynami-Comp Soft"
    },
    Delay: {
        0: "Digital Mono",
        1: "Digital Stereo",
        2: "Analog Mono",
        3: "Analog Stereo",
        4: "Mono Tape",
        5: "Stereo Tape",
        6: "Ping-Pong",
        7: "Dual Delay",
        8: "Reverse Delay",
        10: "Ducking Delay",
        11: "Vintage Digital",
        12: "2290 w/ Modulation",
        13: "Ambient Stereo",
        14: "Deluxe Mind Guy",
        15: "Mono BBD",
        16: "Stereo BBD",
        17: "Lo-Fi Tape",
        18: "Stereo Mind Guy",
        19: "Graphite Copy Delay",
        20: "DM-Two Delay",
        22: "Pan Delay",
        24: "Wandering Delays",
        25: "Dual Head Tape",
        26: "Surround Delay"
    },
    Drive: {
        0: "Rat Distortion",
        1: "PI Fuzz",
        2: "Tube Drive 3-Knob",
        3: "Super OD",
        4: "Treble Boost",
        5: "Mid Boost",
        6: "T808 OD",
        7: "Fat Rat",
        8: "T808 Mod",
        9: "Octave Distortion",
        11: "Hard Fuzz",
        12: "FET Boost",
        13: "Tape Distortion",
        14: "Full OD",
        15: "Blues OD",
        16: "Shred Distortion",
        17: "M-Zone Distortion",
        18: "Bender Fuzz",
        19: "BB Pre",
        20: "Master Fuzz",
        21: "Face Fuzz",
        23: "Eternal Love",
        24: "Esoteric ACB",
        25: "Esoteric RCB",
        26: "Zen Master",
        27: "Tube Drive 4-Knob",
        28: "FAS LED-Drive",
        29: "SDD Preamp",
        30: "FET Preamp",
        31: "Suhr Riot Ge (R)",
        32: "Micro Boost",
        33: "FAS Boost",
        34: "Timothy Mid",
        35: "Shimmer Drive",
        36: "Blackglass 7K",
        37: "Suhr Riot LED (L)",
        38: "Timothy Up",
        39: "Tone of Kings",
        41: "Jam Ray",
        44: "Timothy Down",
        45: "TS9DX +",
        46: "Box o' Crunch",
        48: "Horizon Precision Drive",
        50: "Hoodoo Drive",
        54: "DS1 Distortion Mod",
        56: "Sonic Drive",
        57: "Valve Screamer VS9",
        58: "Maxoff 808",
        59: "Klone Chiron",
        65: "Nobelium OVD-1",
        68: "Sunrise Splendor",
        71: "PI Fuzz - Ram's Head",
        72: "Colortone Booster",
        73: "Colortone OD",
        75: "PI Fuzz - Russian",
        76: "Super Fuzz",
        77: "Tube Drive 5-Knob",
        79: "Angry Chuck"
    },
    Filter: {
        0: "Null",
        1: "Low-Pass",
        2: "Band-Pass",
        3: "High-Pass",
        6: "Peaking",
        8: "Tilt EQ",
        14: "All-Pass",
        15: "Envelope Filter",
        16: "Auto-Wah",
        17: "Touch-Wah"
    },
    Flanger: {
        0: "Digital Mono",
        1: "Digital Stereo",
        2: "Analog Mono",
        3: "Analog Stereo",
        4: "Thru-Zero",
        5: "Stereo Jet",
        6: "Zero Flanger",
        8: "MXF-117",
        9: "BBF-2",
        10: "Electric Mystery",
        11: "Deluxe Mystery",
        13: "Manual Thru-Zero Flanger",
        14: "Step Flanger",
        15: "FAS Flanger",
        17: "Cancel Flange",
        18: "Count of Flanging",
        20: "Harmonoflange",
        22: "Lofty Flange",
        24: "80's Rack Flanger",
        27: "Starship Flanger",
        28: "Trippy Flanger"
    },
    Phaser: {
        0: "Digital Mono",
        1: "Digital Stereo",
        2: "Script 45",
        3: "Script 90",
        4: "Block 90",
        5: "Classic Vibe",
        6: "Stereo 8-Stage",
        8: "Stripe 90",
        10: "FAS Vibe",
        11: "Treadle Phaser",
        12: "Virtuoso Phaser",
        14: "Ultra-Super-Mega Phaser",
        15: "Mutated Twin-Phaser",
        16: "Modern Vibe"
    },
    Reverb: {
        0: "Small Room",
        1: "Medium Room",
        2: "Large Room",
        3: "Small Hall",
        4: "Medium Hall",
        5: "Large Hall",
        6: "Small Chamber",
        7: "Medium Chamber",
        8: "Large Chamber",
        9: "Small Plate",
        10: "Medium Plate",
        11: "Large Plate",
        12: "St. George's Church",
        13: "St. Albans Cathedral",
        14: "York Minster Cathedral",
        15: "Small Spring",
        16: "Medium Spring",
        17: "Large Spring",
        18: "Cavern",
        19: "Stone Quarry",
        20: "Studio",
        21: "Ambience",
        22: "Concert Hall",
        23: "Large Deep Hall",
        24: "Recording Studio C",
        25: "North Church",
        26: "South Church",
        27: "London Plate",
        28: "Sun Plate",
        29: "Huge Room",
        30: "Drum Room",
        32: "Tunnel",
        34: "Large Wooden Room",
        36: "Asylum Hall",
        37: "Deep Space",
        38: "Recording Studio A",
        40: "Vocal Plate",
        41: "Wide Hall",
        42: "Mechanic's Hall",
        43: "Chorus Hall",
        45: "Music Hall",
        47: "Cirrocumulus",
        48: "Cumulonimbus",
        49: "Nimbostratus",
        50: "Stratocumulus",
        51: "Deluxe Spring",
        52: "Opera House",
        54: "Sagittarius",
        58: "Andromeda",
        61: "Ursa Major",
        62: "Pleiades",
        63: "Echo Plate",
        65: "Echo Room",
        66: "Tube Spring",
        67: "Studio Spring",
        68: "Vibrato-King Spring",
        69: "British Spring",
        71: "Gold Plate",
        75: "Nashville Church"
    },
    Tremolo: {
        0: "VCA Trem",
        1: "Panner",
        2: "Bias Trem",
        3: "Harmonic Trem",
        4: "Optical Trem 1",
        6: "Neon Trem"
    },
    Wah: {
        0: "FAS Wah",
        1: "Clyde",
        2: "Cry Babe",
        3: "VX846",
        4: "Color-Tone",
        6: "Mortal",
        7: "VX845"
    },
    DynaCab: {
        0: "1x8 5F1 TWEED",
        2: "1x10 BF PRINCETONE",
        3: "1x10 METRO BLUES",
        4: "1x10 SF PRINCETONE",
        5: "1x12 AC20",
        6: "1x12 BLACK MAGICK",
        8: "1x12 DELUXE TWEED",
        9: "1x12 DELUXE VERB",
        10: "1x12 DIV13 CJ11",
        11: "1x12 G12T-100",
        12: "1x12 HOT KITTY",
        13: "1x12 JR BLUES",
        14: "1x12 NUCLEAR TONE",
        15: "1x12 SCHOLZ",
        16: "1x12 TWEED 20112",
        17: "1x12 VIBRATO LUX",
        18: "1x15 HEART KEY",
        19: "1x15 PORTABASS",
        20: "1x15 VIBROVERB",
        22: "2x10 SUPER 6G4",
        23: "2x12 5153 STEALTH",
        24: "2x12 65 BASSGUY",
        25: "2x12 CHIEFMAN",
        26: "2x12 CLASS-A 30W",
        27: "2x12 DOUBLE VERB",
        28: "2x12 LEAD 80",
        29: "2x12 TEXAS STAR",
        30: "4x10 BASSGUY RI",
        31: "4x12 1960TV",
        32: "4x12 5153",
        33: "4x12 5153 STEALTH",
        34: "4x12 CITRUS",
        35: "4x12 FRIEDMAN GB",
        36: "4x12 FRIEDMAN V30",
        37: "4x12 LERXST",
        38: "4x12 RECTO SLANT",
        39: "4x12 RECTO STRAIGHT",
        40: "4x12 RUMBLE EV12L",
        41: "4x12 RUMBLE EV12S",
        42: "4x12 SOLO 100",
        43: "4x12 USA MC90"
    }
};

return {TYPE_BINARY_IDS}})()
const {decodeRawPatch}=(()=>{
const RAW_PATCH_CRC_OFFSET = 0x04;
const RAW_PATCH_DECOMP_SIZE_OFFSET = 0x48;
const RAW_PATCH_COMP_SIZE_OFFSET = 0x4a;
const RAW_PATCH_BODY_OFFSET = 0x4c;
const CRC_INIT = 0xaa55;
function decode3to16(payload) {
    const words = Math.floor(payload.length / 3);
    const out = new Uint8Array(words * 2);
    for(let i = 0; i < words; i++){
        const o = i * 3;
        const v = (payload[o] | payload[o + 1] << 7 | payload[o + 2] << 14) & 0xffff;
        out[i * 2] = v & 0xff;
        out[i * 2 + 1] = v >> 8 & 0xff;
    }
    return out;
}
class BitReader {
    data;
    pos = 0;
    bit = 0;
    constructor(data){
        this.data = data;
    }
    readBit() {
        const b = this.data[this.pos] ?? 0;
        const out = b >> 7 - this.bit & 1;
        this.bit += 1;
        if (this.bit === 8) {
            this.bit = 0;
            this.pos += 1;
        }
        return out;
    }
    readBitStrict() {
        if (this.exhausted) throw new Error(TREE_TRUNCATED);
        return this.readBit();
    }
    get exhausted() {
        return this.pos >= this.data.length;
    }
}
const TREE_TRUNCATED = 'preset body: Huffman tree truncated';
const TREE_MALFORMED = 'preset body: Huffman tree malformed (more than 256 symbols)';
const MAX_TREE_INTERNALS = 255;
function buildTree(r) {
    let internals = 0;
    const build = ()=>{
        if (r.readBitStrict() === 1) {
            let v = 0;
            for(let i = 0; i < 8; i++)v = v << 1 | r.readBitStrict();
            return {
                value: v
            };
        }
        if (++internals > MAX_TREE_INTERNALS) throw new Error(TREE_MALFORMED);
        const left = build();
        const right = build();
        return {
            value: -1,
            left,
            right
        };
    };
    return build();
}
function huffmanUncompress(data, outputSize) {
    const r = new BitReader(data);
    const root = buildTree(r);
    const out = new Uint8Array(outputSize);
    let i = 0;
    for(; i < outputSize; i++){
        if (r.exhausted) break;
        let node = root;
        while(node.value < 0)node = r.readBit() ? node.right : node.left;
        out[i] = node.value & 0xff;
    }
    return r.exhausted ? out.subarray(0, i) : out;
}
function crc16ccitt(data, init = CRC_INIT) {
    let crc = init & 0xffff;
    for (const byte of data){
        crc ^= byte << 8 & 0xffff;
        for(let i = 0; i < 8; i++){
            crc = crc & 0x8000 ? (crc << 1 ^ 0x1021) & 0xffff : crc << 1 & 0xffff;
        }
    }
    return crc & 0xffff;
}
function computeRawPatchCrc(rawPatch) {
    const tmp = rawPatch.slice();
    tmp[RAW_PATCH_CRC_OFFSET] = 0;
    tmp[RAW_PATCH_CRC_OFFSET + 1] = 0;
    return crc16ccitt(tmp, CRC_INIT);
}
function u16le(buf, off) {
    return (buf[off] | buf[off + 1] << 8) & 0xffff;
}
function computeRawPatchXor(rawPatch) {
    let xor = 0;
    for(let i = 0; i + 1 < rawPatch.length; i += 2){
        xor ^= rawPatch[i] | rawPatch[i + 1] << 8;
    }
    return xor & 0xffff;
}
function isEmptyRawPatch(rawPatch) {
    if (rawPatch.length === 0) return false;
    for(let i = 0; i < rawPatch.length; i++)if (rawPatch[i] !== 0) return false;
    return true;
}
function decodeRawPatch(chunkPayloads) {
    let total = 0;
    for (const c of chunkPayloads)total += c.length - 2;
    const packed = new Uint8Array(total);
    let off = 0;
    for (const c of chunkPayloads){
        packed.set(c.subarray(2), off);
        off += c.length - 2;
    }
    const rawPatch = decode3to16(packed);
    const storedCrc = u16le(rawPatch, RAW_PATCH_CRC_OFFSET);
    const computedCrc = computeRawPatchCrc(rawPatch);
    if (isEmptyRawPatch(rawPatch)) {
        return {
            rawPatch,
            storedCrc,
            computedCrc,
            crcValid: false,
            decompSize: 0,
            compSize: 0,
            body: new Uint8Array(0),
            empty: true
        };
    }
    const decompSize = u16le(rawPatch, RAW_PATCH_DECOMP_SIZE_OFFSET);
    const compSize = u16le(rawPatch, RAW_PATCH_COMP_SIZE_OFFSET);
    const compData = rawPatch.subarray(RAW_PATCH_BODY_OFFSET, RAW_PATCH_BODY_OFFSET + compSize);
    const body = huffmanUncompress(compData, decompSize);
    return {
        rawPatch,
        storedCrc,
        computedCrc,
        crcValid: storedCrc === computedCrc,
        decompSize,
        compSize,
        body,
        empty: false
    };
}

return {decodeRawPatch}})()
const {parsePresetDump,parsePresetBank}=(()=>{
const SYSEX_START = 0xf0;
const SYSEX_END = 0xf7;
const FRACTAL_MFR = [
    0x00,
    0x01,
    0x74
];
const FUNC_PRESET_HEADER = 0x77;
const FUNC_PRESET_CHUNK = 0x78;
const FUNC_PRESET_FOOTER = 0x79;
const HEADER_LEN = 13;
const CHUNK_LEN = 3082;
const FOOTER_LEN = 11;
const ENVELOPE_OVERHEAD = 8;
const HEADER_PAYLOAD_LEN = HEADER_LEN - ENVELOPE_OVERHEAD;
const CHUNK_PAYLOAD_LEN = CHUNK_LEN - ENVELOPE_OVERHEAD;
const FOOTER_PAYLOAD_LEN = FOOTER_LEN - ENVELOPE_OVERHEAD;
const CHUNKS_PER_PRESET = 16;
const PRESET_DUMP_LEN = HEADER_LEN + CHUNK_LEN * CHUNKS_PER_PRESET + FOOTER_LEN;
function hex(b) {
    return '0x' + b.toString(16).padStart(2, '0');
}
function readFrame(bytes, offset, modelId, what) {
    if (bytes[offset] !== SYSEX_START) {
        throw new Error(`${what}: expected F0 at offset ${offset}, got ${hex(bytes[offset] ?? -1)}`);
    }
    for(let i = 0; i < FRACTAL_MFR.length; i++){
        if (bytes[offset + 1 + i] !== FRACTAL_MFR[i]) {
            throw new Error(`${what}: expected Fractal manufacturer ID 00 01 74 at offset ${offset + 1}, ` + `got ${hex(bytes[offset + 1])} ${hex(bytes[offset + 2])} ${hex(bytes[offset + 3])}`);
        }
    }
    if (bytes[offset + 4] !== modelId) {
        throw new Error(`${what}: expected model ID ${hex(modelId)} at offset ${offset + 4}, got ${hex(bytes[offset + 4] ?? -1)}`);
    }
    let end = offset + 6;
    while(end < bytes.length && bytes[end] !== SYSEX_END)end++;
    if (end >= bytes.length) {
        throw new Error(`${what}: no F7 terminator found after offset ${offset}`);
    }
    const length = end - offset + 1;
    const csIndex = end - 1;
    let acc = 0;
    for(let i = offset; i < csIndex; i++)acc ^= bytes[i];
    const expected = acc & 0x7f;
    if (bytes[csIndex] !== expected) {
        throw new Error(`${what}: checksum mismatch at offset ${csIndex}: expected ${hex(expected)}, got ${hex(bytes[csIndex])}`);
    }
    return {
        func: bytes[offset + 5],
        length,
        payload: bytes.slice(offset + 6, csIndex)
    };
}
function expectFrameLength(actual, expected, what) {
    if (actual !== expected) {
        throw new Error(`${what}: expected frame length ${expected}, got ${actual}`);
    }
}
function parsePresetDump(bytes, offset = 0, expectedModelId) {
    if (offset + HEADER_LEN > bytes.length) {
        throw new Error(`parsePresetDump: insufficient bytes for a header at offset ${offset} ` + `(need ${HEADER_LEN}, have ${bytes.length - offset})`);
    }
    const modelId = expectedModelId ?? bytes[offset + 4];
    const header = readFrame(bytes, offset, modelId, 'PRESET_DUMP_HEADER (0x77)');
    if (header.func !== FUNC_PRESET_HEADER) {
        throw new Error(`PRESET_DUMP_HEADER: expected func 0x77 at offset ${offset}, got ${hex(header.func)}`);
    }
    expectFrameLength(header.length, HEADER_LEN, 'PRESET_DUMP_HEADER (0x77)');
    const chunkPayloads = [];
    let cursor = offset + header.length;
    for(;;){
        if (cursor + 6 > bytes.length) {
            throw new Error(`parsePresetDump: ran out of bytes scanning for chunk/footer at offset ${cursor}`);
        }
        const func = bytes[cursor + 5];
        if (func === FUNC_PRESET_FOOTER) break;
        const what = `PRESET_DUMP_CHUNK ${chunkPayloads.length + 1} (0x78)`;
        const chunk = readFrame(bytes, cursor, modelId, what);
        if (chunk.func !== FUNC_PRESET_CHUNK) {
            throw new Error(`${what}: expected func 0x78, got ${hex(chunk.func)}`);
        }
        expectFrameLength(chunk.length, CHUNK_LEN, what);
        chunkPayloads.push(chunk.payload);
        cursor += chunk.length;
    }
    if (chunkPayloads.length === 0) {
        throw new Error('parsePresetDump: no 0x78 chunk frames between header and footer');
    }
    const footer = readFrame(bytes, cursor, modelId, 'PRESET_DUMP_FOOTER (0x79)');
    expectFrameLength(footer.length, FOOTER_LEN, 'PRESET_DUMP_FOOTER (0x79)');
    cursor += footer.length;
    const byteLength = cursor - offset;
    return {
        modelId,
        raw: bytes.slice(offset, cursor),
        byteLength,
        headerPayload: header.payload,
        chunkPayloads,
        footerPayload: footer.payload
    };
}
function parsePresetBank(bytes, expectedModelId) {
    if (bytes.length === 0) {
        throw new Error('parsePresetBank: empty buffer');
    }
    const out = [];
    let cursor = 0;
    while(cursor < bytes.length){
        const parsed = parsePresetDump(bytes, cursor, expectedModelId);
        out.push(parsed);
        cursor += parsed.byteLength;
    }
    return out;
}

return {parsePresetDump,parsePresetBank}})()
const {decodeGen3PresetDump}=(()=>{
const MODEL_AXE_FX_III = 0x10;
const MODEL_FM3 = 0x11;
const MODEL_FM9 = 0x12;
const MODEL_NAMES = {
    [MODEL_AXE_FX_III]: 'Axe-Fx III',
    [MODEL_FM3]: 'FM3',
    [MODEL_FM9]: 'FM9'
};
const BLOCK_HEADER_WORDS = 23;
const HEADER_SIGNATURE_GAP = 12;
const TYPE_H17 = [
    'header',
    17
];
const TYPE_P0 = [
    'param',
    0
];
const TYPE_P4 = [
    'param',
    4
];
const TYPE_P6 = [
    'param',
    6
];
const AMP_PARAM_OFFSETS = {
    type: 0,
    drive: 2,
    bass: 4,
    mid: 6,
    treble: 8,
    master_volume: 10,
    depth: 32,
    sag: 38,
    presence: 40,
    negative_feedback: 42
};
const SHARED_BLOCK_COLS = {
    96: 'Plex Delay',
    48: 'Ten-Tap',
    40: 'Resonator',
    37: 'Comp',
    35: 'Phaser',
    33: 'Flanger',
    29: 'Chorus',
    26: 'PEQ',
    25: 'Wah',
    24: 'Looper',
    22: 'Tremolo',
    21: 'Rotary',
    20: 'GEQ',
    19: 'Gate',
    17: 'Mixer',
    13: 'RingMod',
    12: 'Enhancer',
    11: 'Enhancer',
    10: 'Vol/Pan',
    7: 'Multiplexer',
    6: 'Return',
    2: 'Send'
};
const SHARED_TYPE_LOCS = {
    Chorus: TYPE_H17,
    Drive: TYPE_H17,
    Filter: TYPE_H17,
    Flanger: TYPE_H17,
    Phaser: TYPE_H17,
    Tremolo: TYPE_H17,
    Wah: TYPE_H17,
    Enhancer: TYPE_H17,
    Rotary: TYPE_H17
};
const DEVICE_PROFILES = {
    [MODEL_FM3]: {
        name: 'FM3',
        gridRows: 4,
        gridCols: 12,
        blockColsMap: {
            ...SHARED_BLOCK_COLS,
            144: 'Amp',
            121: 'MultiTap',
            114: 'Pitch',
            113: 'Pitch',
            106: 'Cab',
            101: 'Cab',
            88: 'Delay',
            71: 'Reverb',
            43: 'Drive',
            42: 'Drive'
        },
        typeLocations: {
            ...SHARED_TYPE_LOCS,
            Amp: TYPE_P0,
            Delay: TYPE_P0,
            Reverb: TYPE_H17,
            Comp: TYPE_P6
        }
    },
    [MODEL_FM9]: {
        name: 'FM9',
        gridRows: 6,
        gridCols: 14,
        blockColsMap: {
            ...SHARED_BLOCK_COLS,
            147: 'Amp',
            121: 'MultiTap',
            113: 'Pitch',
            101: 'Cab',
            90: 'Delay',
            73: 'Reverb',
            42: 'Drive'
        },
        typeLocations: {
            ...SHARED_TYPE_LOCS,
            Amp: TYPE_P4,
            Delay: TYPE_P4,
            Reverb: TYPE_P4,
            Comp: TYPE_P6
        }
    },
    [MODEL_AXE_FX_III]: {
        name: 'Axe-Fx III',
        gridRows: 6,
        gridCols: 14,
        blockColsMap: {
            ...SHARED_BLOCK_COLS,
            142: 'Amp',
            121: 'MultiTap',
            113: 'Pitch',
            105: 'Cab',
            88: 'Delay',
            71: 'Reverb',
            42: 'Drive'
        },
        typeLocations: {
            ...SHARED_TYPE_LOCS,
            Amp: TYPE_H17,
            Delay: TYPE_H17,
            Reverb: TYPE_H17,
            Comp: TYPE_P6
        }
    }
};
function getProfile(modelId) {
    return DEVICE_PROFILES[modelId] ?? DEVICE_PROFILES[MODEL_FM3];
}
function typeFieldByteOffset(block, channel, profile) {
    if (block.block === 'Cab') {
        throw new Error('Cab type is not swappable (uses DynaCab bank/id indices)');
    }
    const loc = profile.typeLocations[block.block];
    if (!loc) {
        throw new Error(`No type-location rule for block "${block.block}" on ${profile.name}`);
    }
    const ch = CHANNEL_LETTERS.indexOf(channel.toUpperCase());
    if (ch < 0) throw new Error(`Invalid channel "${channel}" (expected A/B/C/D)`);
    const [kind, off] = loc;
    if (kind === 'header') {
        if (block.rows >= 4 && block.cols > 6) {
            if (ch === 0) return block.offset + 17 * 2;
            return block.params_offset + (ch - 1) * block.cols * 2 + (block.cols - 6) * 2;
        }
        return block.offset + off * 2;
    }
    if (block.block === 'Amp' || block.rows >= 4) {
        return block.params_offset + ch * block.cols * 2 + off * 2;
    }
    return block.params_offset + off * 2;
}
const EFFECT_BASES = {
    37: 'Input',
    42: 'Output',
    46: 'Comp',
    50: 'GEQ',
    54: 'PEQ',
    58: 'Amp',
    62: 'Cab',
    66: 'Reverb',
    70: 'Delay',
    74: 'MultiTap',
    78: 'Chorus',
    82: 'Flanger',
    86: 'Rotary',
    90: 'Phaser',
    94: 'Wah',
    98: 'Formant',
    102: 'Vol/Pan',
    106: 'Tremolo',
    110: 'Pitch',
    114: 'Filter',
    118: 'Drive',
    122: 'Enhancer',
    126: 'Mixer',
    130: 'Synth',
    138: 'Megatap',
    146: 'Gate',
    150: 'RingMod',
    154: 'MultiComp',
    158: 'Ten-Tap',
    162: 'Resonator',
    166: 'Looper',
    178: 'Plex Delay',
    182: 'Send',
    186: 'Return',
    191: 'Multiplexer'
};
function effectName(eid) {
    if (eid in EFFECT_BASES) return `${EFFECT_BASES[eid]} 1`;
    for (const [baseStr, name] of Object.entries(EFFECT_BASES)){
        const base = Number(baseStr);
        const d = eid - base;
        if (d > 0 && d <= 3) return `${name} ${d + 1}`;
    }
    return undefined;
}
function effectFamily(eid) {
    if (eid in EFFECT_BASES) return EFFECT_BASES[eid];
    for (const [baseStr, name] of Object.entries(EFFECT_BASES)){
        const base = Number(baseStr);
        const d = eid - base;
        if (d > 0 && d <= 3) return name;
    }
    return undefined;
}
const MODIFIER_SOURCE_NAMES = {
    1: 'LFO 1A',
    2: 'LFO 1B',
    3: 'LFO 2A',
    4: 'LFO 2B',
    5: 'ADSR 1',
    6: 'ADSR 2',
    7: 'Sequencer',
    8: 'Envelope Follower',
    9: 'Pitch Follower',
    10: 'Pedal 1',
    14: 'External 1',
    15: 'External 2',
    16: 'External 3',
    17: 'External 4',
    18: 'External 5',
    30: 'Scene Controller 1',
    31: 'Scene Controller 2',
    32: 'Scene Controller 3',
    33: 'Scene Controller 4',
    34: 'FC Pedal 1',
    35: 'FC Pedal 2',
    50: 'Control Switch 1',
    51: 'Control Switch 2',
    56: 'Manual 1',
    57: 'Manual 2',
    58: 'Manual 3',
    59: 'Manual 4',
    60: 'Manual 5'
};
const CAB_BANK_NAMES = {
    0: 'FACTORY 1',
    1: 'FACTORY 2',
    3: 'LEGACY'
};
const CAB_MODE_NAMES = {
    0: 'LEGACY',
    1: 'DYNA-CAB'
};
const CAB_MIC_NAMES = {
    0: 'Condenser',
    1: 'Ribbon',
    2: 'Dynamic 1',
    3: 'Dynamic 2'
};
function u16(data, off) {
    return ((data[off] ?? 0) | (data[off + 1] ?? 0) << 8) & 0xffff;
}
function scale10(raw) {
    return Math.round(raw / 65535 * 1000) / 100;
}
const FM3_AMP_TYPES = Object.fromEntries(FM3_ROSTERS.amp.map(({ value, name })=>[
        value,
        name
    ]));
function presetTypeRoster(block, modelId) {
    if (block !== 'Amp') return TYPE_BINARY_IDS[block] ?? {};
    if (modelId === MODEL_AXE_FX_III) return AXE3_ENUM_OVERRIDES.DISTORT['0'];
    if (modelId === MODEL_FM9) return FM9_AMP_ROSTER;
    return FM3_AMP_TYPES;
}
function typeName(block, id, modelId) {
    return presetTypeRoster(block, modelId)[id];
}
const CHANNEL_LETTERS = [
    'A',
    'B',
    'C',
    'D'
];
const SCENE_MIDI_EID = 190;
const SCENE_MIDI_NAME = 'Scene MIDI';
const GRID_BASE = 0x104;
function parseGrid(data, rows, cols) {
    const wordsPerCol = rows * 2;
    const out = [];
    for(let col = 0; col < cols; col++){
        for(let row = 0; row < rows; row++){
            const idx = col * wordsPerCol + row * 2;
            const eid = u16(data, GRID_BASE + idx * 2);
            const flag = u16(data, GRID_BASE + (idx + 1) * 2);
            if (eid === 0) continue;
            const cell = {
                effect_id: eid,
                row,
                col,
                route_flag: flag,
                name: ''
            };
            if (eid > 1000) {
                cell.name = `Shunt ${eid - 1023}`;
                cell.is_shunt = true;
            } else {
                cell.name = eid === SCENE_MIDI_EID ? SCENE_MIDI_NAME : effectName(eid) ?? `eid_${eid}`;
            }
            const fromRows = [];
            for(let r = 0; r < rows; r++)if (flag & 1 << r) fromRows.push(r);
            if (fromRows.length) cell.from_rows = fromRows;
            out.push(cell);
        }
    }
    return out;
}
function findRecordWalkStart(data) {
    const size = (BLOCK_HEADER_WORDS + 25) * 2;
    for(let off = 0x200; off < data.length - 70; off += 2){
        if (u16(data, off + 30) !== 25 || u16(data, off + 32) !== 1) continue;
        const next = off + size;
        if (next + 34 <= data.length && u16(data, next + 30) === 25 && u16(data, next + 32) === 1) {
            return off;
        }
    }
    return -1;
}
function walkBlocks(data, chainStart, profile, placedEids, modelId) {
    const { typeLocations } = profile;
    const results = [];
    let pos = chainStart;
    while(pos + BLOCK_HEADER_WORDS * 2 + 2 <= data.length){
        const cols = u16(data, pos + 30);
        const rows = u16(data, pos + 32);
        if (cols === 0 || rows === 0 || cols > 500 || rows > 8) break;
        const size = (BLOCK_HEADER_WORDS + cols * rows) * 2;
        if (pos + size > data.length) break;
        if (cols === 25 && rows === 1) {
            pos += size;
            continue;
        }
        const sigEid = pos >= HEADER_SIGNATURE_GAP ? u16(data, pos - HEADER_SIGNATURE_GAP) : 0;
        if (!placedEids.has(sigEid)) {
            pos += size;
            continue;
        }
        if (sigEid === SCENE_MIDI_EID) {
            if (cols === 257 && rows === 1) {
                results.push({
                    block: SCENE_MIDI_NAME,
                    cols,
                    rows,
                    offset: pos,
                    params_offset: pos + BLOCK_HEADER_WORDS * 2
                });
            }
            pos += size;
            continue;
        }
        const blockName = effectFamily(sigEid);
        if (!blockName) {
            pos += size;
            continue;
        }
        const paramsStart = pos + BLOCK_HEADER_WORDS * 2;
        const block = {
            block: blockName,
            cols,
            rows,
            offset: pos,
            params_offset: paramsStart
        };
        if (pos >= 2) {
            const sceneCh = [
                u16(data, pos - 2)
            ];
            for(let i = 0; i < 7; i++)sceneCh.push(u16(data, pos + i * 2));
            const sceneByp = [];
            for(let i = 0; i < 8; i++)sceneByp.push(u16(data, pos + (7 + i) * 2));
            block.scene_channels = sceneCh.map((v)=>v < 4 ? CHANNEL_LETTERS[v] : `ch_${v}`);
            block.scene_bypass = sceneByp.map((v)=>Boolean(v));
        }
        if (blockName === 'Cab') {
            const bank1 = u16(data, pos + 17 * 2);
            const bank2 = u16(data, pos + 18 * 2);
            const cab1 = u16(data, pos + 21 * 2);
            const cab2 = u16(data, pos + 22 * 2);
            block.bank1 = CAB_BANK_NAMES[bank1] ?? `bank_${bank1}`;
            block.cab1 = cab1;
            if (cab2) {
                block.bank2 = CAB_BANK_NAMES[bank2] ?? `bank_${bank2}`;
                block.cab2 = cab2;
            }
            const dynaIds = TYPE_BINARY_IDS.DynaCab ?? {};
            const channels = {};
            for(let ch = 0; ch < 4; ch++){
                const base = paramsStart + ch * cols * 2;
                const modeId = u16(data, base + 25 * 2);
                const c = {
                    mode: CAB_MODE_NAMES[modeId] ?? `mode_${modeId}`
                };
                if (modeId === 1) {
                    const dc1 = u16(data, base + 79 * 2);
                    c.dynacab1_id = dc1;
                    if (dynaIds[dc1]) c.dynacab1 = dynaIds[dc1];
                    const dc2 = u16(data, base + 80 * 2);
                    if (dynaIds[dc2]) c.dynacab2 = dynaIds[dc2];
                    const mic = u16(data, base + 83 * 2);
                    c.mic = CAB_MIC_NAMES[mic] ?? `mic_${mic}`;
                }
                channels[CHANNEL_LETTERS[ch]] = c;
            }
            block.channels = channels;
        } else if (blockName in typeLocations) {
            const [locKind, locOffset] = typeLocations[blockName];
            if (locKind === 'header') {
                const typeId = u16(data, pos + locOffset * 2);
                block.type_id = typeId;
                const tn = typeName(blockName, typeId, modelId);
                if (tn) block.type = tn;
                if (rows >= 4 && cols > 6) {
                    const nextChTypeIdx = cols - 6;
                    const channels = {};
                    for(let ch = 0; ch < 4; ch++){
                        let tid;
                        if (ch === 0) tid = typeId;
                        else {
                            const prevBase = paramsStart + (ch - 1) * cols * 2;
                            tid = u16(data, prevBase + nextChTypeIdx * 2);
                        }
                        const c = {
                            type_id: tid
                        };
                        const n = typeName(blockName, tid, modelId);
                        if (n) c.type = n;
                        channels[CHANNEL_LETTERS[ch]] = c;
                    }
                    block.channels = channels;
                }
            } else if (blockName === 'Amp') {
                const shift = locOffset * 2;
                const channels = {};
                for(let ch = 0; ch < 4; ch++){
                    const base = paramsStart + ch * cols * 2;
                    const tid = u16(data, base + shift + AMP_PARAM_OFFSETS.type);
                    const c = {
                        type_id: tid
                    };
                    const n = typeName('Amp', tid, modelId);
                    if (n) c.type = n;
                    for (const [param, off] of Object.entries(AMP_PARAM_OFFSETS)){
                        if (param === 'type') continue;
                        c[param] = scale10(u16(data, base + shift + off));
                    }
                    channels[CHANNEL_LETTERS[ch]] = c;
                }
                block.channels = channels;
            } else if (rows >= 4) {
                const channels = {};
                for(let ch = 0; ch < 4; ch++){
                    const base = paramsStart + ch * cols * 2;
                    const tid = u16(data, base + locOffset * 2);
                    const c = {
                        type_id: tid
                    };
                    const n = typeName(blockName, tid, modelId);
                    if (n) c.type = n;
                    channels[CHANNEL_LETTERS[ch]] = c;
                }
                block.channels = channels;
            } else {
                const typeId = u16(data, paramsStart + locOffset * 2);
                block.type_id = typeId;
                const tn = typeName(blockName, typeId, modelId);
                if (tn) block.type = tn;
            }
        }
        results.push(block);
        pos += size;
    }
    return results;
}
const MODIFIER_ENTRY_BYTES = 96;
const MODIFIER_ENTRY_COUNT = 32;
const MODIFIER_MARKER_OFFSET = 30;
const MODIFIER_SELF_INDEX_OFFSET = 54;
function preChainModifierBase(data, walkStart) {
    const base = walkStart + MODIFIER_MARKER_OFFSET;
    const last = base + (MODIFIER_ENTRY_COUNT - 1) * MODIFIER_ENTRY_BYTES;
    if (walkStart < 0 || last + 24 > data.length || u16(data, last) !== 25 || u16(data, last + 2) !== 1) return undefined;
    const aligned = u16(data, base + MODIFIER_SELF_INDEX_OFFSET) === 4 || u16(data, base + MODIFIER_ENTRY_BYTES + MODIFIER_SELF_INDEX_OFFSET) === 5;
    return aligned ? base : undefined;
}
function extractPreChainModifiers(data, base) {
    const out = [];
    for(let i = 0; i < MODIFIER_ENTRY_COUNT; i++){
        const abs = base + i * MODIFIER_ENTRY_BYTES;
        if (u16(data, abs) !== 25 || u16(data, abs + 2) !== 1) continue;
        if (i < MODIFIER_ENTRY_COUNT - 1 && u16(data, abs + MODIFIER_SELF_INDEX_OFFSET) !== i + 4) continue;
        const sourceId = u16(data, abs + 2 * 2);
        const target = effectName(u16(data, abs + 10 * 2));
        if (!target) continue;
        const paramNum = u16(data, abs + 11 * 2);
        out.push({
            source: MODIFIER_SOURCE_NAMES[sourceId] ?? `source_${sourceId}`,
            target,
            param: paramNum,
            origin: 'pre-chain'
        });
    }
    return out;
}
function extractChainModifiers(data, chainStart) {
    const out = [];
    let pos = chainStart;
    while(pos + BLOCK_HEADER_WORDS * 2 + 2 <= data.length){
        const cols = u16(data, pos + 30);
        const rows = u16(data, pos + 32);
        if (cols === 0 || rows === 0 || cols > 500 || rows > 8) break;
        const size = (BLOCK_HEADER_WORDS + cols * rows) * 2;
        if (cols === 25 && rows === 1) {
            const paramsStart = pos + BLOCK_HEADER_WORDS * 2;
            const targetEid = u16(data, paramsStart + 2 * 2);
            if (targetEid !== 0) {
                const sourceId = u16(data, pos + 17 * 2);
                out.push({
                    source: MODIFIER_SOURCE_NAMES[sourceId] ?? `source_${sourceId}`,
                    target: effectName(targetEid) ?? `eid_${targetEid}`,
                    param: u16(data, paramsStart + 3 * 2),
                    origin: 'chain'
                });
            }
        }
        pos += size;
    }
    return out;
}
const CONTROLLERS_LAYOUTS = {
    [MODEL_FM3]: {
        base: 0x1f2,
        wordsPerSlot: 130
    },
    [MODEL_AXE_FX_III]: {
        base: 0x282,
        wordsPerSlot: 178
    },
    [MODEL_FM9]: {
        base: 0xe9a,
        wordsPerSlot: 130
    }
};
const SCENE_CTRL_VALUE_WORD = 72;
function extractSceneControllers(data, modelId) {
    const layout = CONTROLLERS_LAYOUTS[modelId];
    if (!layout) return [];
    const { base, wordsPerSlot } = layout;
    const firstValue = base + SCENE_CTRL_VALUE_WORD * 2;
    if (firstValue + 64 > data.length || u16(data, base - 4) !== wordsPerSlot || u16(data, base - 2) !== 4) return [];
    const out = [];
    for(let sc = 0; sc < 4; sc++){
        const off = firstValue + sc * 16;
        const raw = [];
        for(let i = 0; i < 8; i++)raw.push(u16(data, off + i * 2));
        out.push({
            controller: `Scene Controller ${sc + 1}`,
            values: raw.map((v)=>Math.round(v / 65535 * 1000) / 10),
            raw
        });
    }
    return out;
}
function asciiName(data, start, len) {
    let s = '';
    for(let i = 0; i < len; i++){
        const b = data[start + i] ?? 0;
        if (b === 0) break;
        s += String.fromCharCode(b);
    }
    return s.trim();
}
function decodeGen3Body(body, modelId) {
    const profile = getProfile(modelId);
    const out = {};
    if (body.length >= 0x104) {
        const scenes = [];
        for(let i = 0; i < 8; i++)scenes.push(asciiName(body, 4 + i * 32, 32));
        out.scene_names = scenes;
    }
    const gridTableEnd = GRID_BASE + profile.gridRows * profile.gridCols * 2 * 2;
    if (body.length >= gridTableEnd) {
        out.grid = parseGrid(body, profile.gridRows, profile.gridCols);
    }
    const walkStart = findRecordWalkStart(body);
    const modifierBase = preChainModifierBase(body, walkStart);
    const chainStart = modifierBase === undefined ? walkStart : walkStart + MODIFIER_ENTRY_COUNT * MODIFIER_ENTRY_BYTES;
    if (chainStart >= 0) {
        const placedEids = new Set((out.grid ?? []).filter((c)=>!c.is_shunt && c.effect_id > 0).map((c)=>c.effect_id));
        out.blocks = walkBlocks(body, chainStart, profile, placedEids, modelId);
        const amp = out.blocks.find((b)=>b.block === 'Amp');
        if (amp?.channels) out.amp1 = amp.channels;
    }
    const pre = modifierBase === undefined ? [] : extractPreChainModifiers(body, modifierBase);
    const chain = chainStart >= 0 ? extractChainModifiers(body, chainStart) : [];
    const seen = new Set(pre.map((m)=>`${m.target}\u0000${m.param}`));
    const merged = [
        ...pre
    ];
    for (const m of chain){
        const key = `${m.target}\u0000${m.param}`;
        if (!seen.has(key)) {
            merged.push(m);
            seen.add(key);
        }
    }
    if (merged.length) out.modifiers = merged;
    const sceneControllers = extractSceneControllers(body, modelId);
    if (sceneControllers.length) out.scene_controllers = sceneControllers;
    return out;
}
function modelName(modelId) {
    return MODEL_NAMES[modelId] ?? `model_0x${modelId.toString(16)}`;
}
function rawPatchName(rawPatch) {
    return asciiName(rawPatch, 0x08, 32);
}
function decodeGen3PresetDump(bytes, expectedModelId) {
    const parsed = parsePresetDump(bytes, 0, expectedModelId);
    const decoded = decodeRawPatch(parsed.chunkPayloads);
    const body = decodeGen3Body(decoded.body, parsed.modelId);
    return {
        model_id: parsed.modelId,
        model_name: modelName(parsed.modelId),
        preset_name: rawPatchName(decoded.rawPatch),
        crc_valid: decoded.crcValid,
        empty: decoded.empty,
        decompressed_size: decoded.decompSize,
        decompressed_body: decoded.body,
        ...body
    };
}

return {decodeGen3PresetDump}})()
return {decodeGen3PresetDump,parsePresetBank,FM3_ROSTERS}})()
