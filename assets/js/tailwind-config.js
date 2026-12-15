const c=n=>`rgb(var(--${n}) / <alpha-value>)`;
tailwind.config={darkMode:'class',theme:{extend:{
 fontFamily:{display:['"Readex Pro"','"IBM Plex Sans Arabic"','system-ui','sans-serif'],body:['"IBM Plex Sans Arabic"','system-ui','sans-serif']},
 colors:{paper:c('paper'),card:c('card'),ink:c('ink'),soft:c('soft'),line:c('line'),brand:c('brand'),onbrand:c('onbrand')}}}};
