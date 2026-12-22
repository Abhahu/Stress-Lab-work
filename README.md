# 2D stress and strain rosette analysis
Client-side HTML/CSS/JS. No build step, backend or personal data.

## Features
Stress transformation with live Mohr's circle (draggable A′) and rotated element; rectangular and delta rosettes; unit conversion; four preset inputs.

## Theory

## Assumptions
Plane stress (σz = 0), homogeneous isotropic linear elastic material, small strains. Gauge transverse sensitivity and temperature effects are not corrected. τmax and γmax are **in-plane** values; if σ1 and σ2 have the same sign, the absolute maximum shear is out of plane.

## Sign conventions
- Tension +, compression −.
- τxy + acts on the +x face toward +y (and on the +y face toward +x).
- θ is CCW from +x, in degrees.
- Mohr's circle: σ right, τ **downward**. A = (σx, τxy), B = (σy, −τxy). CCW θ on the element is CCW 2θ on the circle.

## Equations
    σx' = (σx+σy)/2 + (σx−σy)/2·cos2θ + τxy·sin2θ
    σy' = (σx+σy)/2 − (σx−σy)/2·cos2θ − τxy·sin2θ
    τx'y' = −(σx−σy)/2·sin2θ + τxy·cos2θ
    R = √(((σx−σy)/2)² + τxy²),  σ1,2 = σavg ± R,  τmax = R
    θp1 = ½·atan2(τxy, (σx−σy)/2),  θp2 = θp1 ± 90°,  θs = θp1 − 45°
    εθ = εx·cos²θ + εy·sin²θ + γxy·sinθ·cosθ
    Rectangular: εx=εa, εy=εc, γxy=2εb−εa−εc
    Delta: εx=εa, εy=(2(εb+εc)−εa)/3, γxy=2(εb−εc)/√3
    ε1,2 = (εx+εy)/2 ± √(((εx−εy)/2)² + (γxy/2)²),  γmax = ε1−ε2
    σ1 = E(ε1+νε2)/(1−ν²),  σ2 = E(ε2+νε1)/(1−ν²)
    σx = E(εx+νεy)/(1−ν²),  σy = E(εy+νεx)/(1−ν²),  τxy = Gγxy,  G = E/(2(1+ν))

Delta gauges lie along the sides of an equilateral triangle: a on the base (0°), b on the left (60°), c on the right (120°).

## Validation
Hand calculations round every step to 4 decimal places. The application keeps full precision and displays up to 4 decimal places, so the last digits can differ slightly. All differences are below 0.1 %. Strains are in με and stresses in MPa. To repeat a case, choose its entry in the side menu; `node tests/validate.js` runs all four.

### Case 1: plane stresses
Inputs: σx = 86, σy = -34, τxy = 47 MPa, θ = 33°.

1. σavg = 26.0; h = (σx − σy)/2 = 60.0
2. R = √(h² + τxy²) = 76.2168
3. σ1 = 102.2168; σ2 = -50.2168; τmax = 76.2168
4. θp1 = ½·atan2(τxy, h) = 19.0364°
5. cos 66° = 0.4067; sin 66° = 0.9135
6. σx' = 26.0 + (24.402) + (42.9345) = 93.3365
7. σy' = 26.0 − (24.402) − (42.9345) = -41.3365
8. τx'y' = −(54.81) + (19.1149) = -35.6951

### Case 2: negative pure shear
Inputs: σx = 0, σy = 0, τxy = -55 MPa, θ = 24°.

1. σavg = 0.0; h = (σx − σy)/2 = 0.0
2. R = √(h² + τxy²) = 55.0
3. σ1 = 55.0; σ2 = -55.0; τmax = 55.0
4. θp1 = ½·atan2(τxy, h) = -45.0°
5. cos 48° = 0.6691; sin 48° = 0.7431
6. σx' = 0.0 + (0.0) + (-40.8705) = -40.8705
7. σy' = 0.0 − (0.0) − (-40.8705) = 40.8705
8. τx'y' = −(0.0) + (-36.8005) = -36.8005

### Case 3: rectangular rosette
Inputs: εa = 620, εb = 180, εc = -240 με, E = 200 GPa, ν = 0.3.

1. εx = εa = 620; εy = εc, γxy = 2εb − εa − εc, so εy = -240, γxy = -20
2. εavg = 190.0; h = 430.0; R = √(h² + (γxy/2)²) = 430.1163
3. ε1 = 620.1163; ε2 = -240.1163
4. θp1 = ½·atan2(γxy/2, h) = -0.6661°
5. E/(1 − ν²) = 219780.2198 MPa
6. σ1 = 120.4575; σ2 = -11.886; τmax = 66.1718 MPa

### Case 4: delta rosette
Inputs: εa = 410, εb = -95, εc = 265 με, E = 70 GPa, ν = 0.33.

1. εx = εa = 410; εy = (2(εb + εc) − εa)/3, γxy = 2(εb − εc)/√3, so εy = -23.3333, γxy = -415.6804
2. εavg = 193.3333; h = 216.6667; R = √(h² + (γxy/2)²) = 300.2366
3. ε1 = 493.5699; ε2 = -106.9033
4. θp1 = ½·atan2(γxy/2, h) = -21.9045°
5. E/(1 − ν²) = 78554.5954 MPa
6. σ1 = 36.0009; σ2 = 4.3971; τmax = 15.8019 MPa

## Run locally
1. Open the `abdul cat4` folder in VS Code.
2. Install the **Live Server** extension, right-click `index.html`, choose **Open with Live Server**. (Double-clicking the file will not work: ES modules need a server.)
3. Test the maths (Node 18+): `node tests/validate.js`

## Deploy to GitHub Pages
1. Create an empty public repository on GitHub, for example `rosette-lab`.
2. In the VS Code terminal, inside the folder:

        git init
        git add .
        git commit -m "Stress and rosette analyzer"
        git branch -M main
        git remote add origin https://github.com/YOUR-USERNAME/rosette-lab.git
        git push -u origin main

3. On GitHub: **Settings → Pages → Deploy from a branch**, choose `main` and `/ (root)`, then Save.
4. After a minute or two the site is at `https://YOUR-USERNAME.github.io/rosette-lab/`.
