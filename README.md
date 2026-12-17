# Surveillance Map

This repository holds a few scraper scripts for public surveillance camera location databases. It runs a daily Github Actions cron job that updates the data in the `datasets/` folder with new information.

## Datasets

Currently, we only have one scraper for cameras run by [Gabriel](https://www.gabriel.com.br/home), a Brazilian private surveillance company that contributes data to state-owned databases such as [Smart Sampa](https://smartsampa.prefeitura.sp.gov.br/).

<!-- gabriel:start -->
There are currently **11,328 unique camera locations** in this dataset, last updated on **17-12-2026**.
<!-- gabriel:end -->

[Download the dataset (JSON)](datasets/gabriel.json)<!-- map:start --> · [Explore the interactive map](https://beescuit.github.io/surveillance-map/)<!-- map:end -->

The scraper checks [Gabriel’s public map data](https://mapa-atuacao.gabriel.com.br/locations.fixed.json) daily. Each location is counted once, even if more than one camera shares the same coordinates.