/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 52.0, "minX": 0.0, "maxY": 1450.0, "series": [{"data": [[0.0, 52.0], [0.1, 66.0], [0.2, 67.0], [0.3, 68.0], [0.4, 68.0], [0.5, 69.0], [0.6, 71.0], [0.7, 72.0], [0.8, 72.0], [0.9, 73.0], [1.0, 73.0], [1.1, 75.0], [1.2, 75.0], [1.3, 75.0], [1.4, 76.0], [1.5, 77.0], [1.6, 77.0], [1.7, 78.0], [1.8, 78.0], [1.9, 79.0], [2.0, 79.0], [2.1, 80.0], [2.2, 80.0], [2.3, 81.0], [2.4, 81.0], [2.5, 82.0], [2.6, 82.0], [2.7, 82.0], [2.8, 83.0], [2.9, 83.0], [3.0, 83.0], [3.1, 84.0], [3.2, 84.0], [3.3, 84.0], [3.4, 85.0], [3.5, 85.0], [3.6, 85.0], [3.7, 86.0], [3.8, 86.0], [3.9, 87.0], [4.0, 87.0], [4.1, 87.0], [4.2, 88.0], [4.3, 88.0], [4.4, 88.0], [4.5, 89.0], [4.6, 89.0], [4.7, 89.0], [4.8, 89.0], [4.9, 89.0], [5.0, 90.0], [5.1, 90.0], [5.2, 90.0], [5.3, 90.0], [5.4, 91.0], [5.5, 91.0], [5.6, 91.0], [5.7, 92.0], [5.8, 92.0], [5.9, 92.0], [6.0, 93.0], [6.1, 93.0], [6.2, 93.0], [6.3, 94.0], [6.4, 94.0], [6.5, 95.0], [6.6, 95.0], [6.7, 96.0], [6.8, 96.0], [6.9, 97.0], [7.0, 97.0], [7.1, 98.0], [7.2, 98.0], [7.3, 99.0], [7.4, 99.0], [7.5, 100.0], [7.6, 100.0], [7.7, 100.0], [7.8, 101.0], [7.9, 101.0], [8.0, 102.0], [8.1, 102.0], [8.2, 103.0], [8.3, 103.0], [8.4, 103.0], [8.5, 104.0], [8.6, 104.0], [8.7, 104.0], [8.8, 104.0], [8.9, 105.0], [9.0, 105.0], [9.1, 105.0], [9.2, 106.0], [9.3, 106.0], [9.4, 107.0], [9.5, 107.0], [9.6, 108.0], [9.7, 108.0], [9.8, 108.0], [9.9, 109.0], [10.0, 109.0], [10.1, 110.0], [10.2, 111.0], [10.3, 111.0], [10.4, 112.0], [10.5, 114.0], [10.6, 115.0], [10.7, 115.0], [10.8, 116.0], [10.9, 117.0], [11.0, 118.0], [11.1, 119.0], [11.2, 119.0], [11.3, 120.0], [11.4, 120.0], [11.5, 122.0], [11.6, 123.0], [11.7, 126.0], [11.8, 128.0], [11.9, 133.0], [12.0, 137.0], [12.1, 140.0], [12.2, 141.0], [12.3, 143.0], [12.4, 146.0], [12.5, 149.0], [12.6, 151.0], [12.7, 152.0], [12.8, 153.0], [12.9, 154.0], [13.0, 155.0], [13.1, 156.0], [13.2, 157.0], [13.3, 157.0], [13.4, 157.0], [13.5, 158.0], [13.6, 158.0], [13.7, 159.0], [13.8, 159.0], [13.9, 159.0], [14.0, 160.0], [14.1, 160.0], [14.2, 161.0], [14.3, 161.0], [14.4, 161.0], [14.5, 162.0], [14.6, 163.0], [14.7, 164.0], [14.8, 164.0], [14.9, 165.0], [15.0, 165.0], [15.1, 166.0], [15.2, 167.0], [15.3, 168.0], [15.4, 169.0], [15.5, 171.0], [15.6, 172.0], [15.7, 173.0], [15.8, 174.0], [15.9, 175.0], [16.0, 177.0], [16.1, 178.0], [16.2, 179.0], [16.3, 179.0], [16.4, 181.0], [16.5, 181.0], [16.6, 184.0], [16.7, 184.0], [16.8, 185.0], [16.9, 186.0], [17.0, 186.0], [17.1, 187.0], [17.2, 188.0], [17.3, 189.0], [17.4, 190.0], [17.5, 191.0], [17.6, 192.0], [17.7, 193.0], [17.8, 193.0], [17.9, 196.0], [18.0, 198.0], [18.1, 203.0], [18.2, 205.0], [18.3, 207.0], [18.4, 209.0], [18.5, 211.0], [18.6, 213.0], [18.7, 215.0], [18.8, 217.0], [18.9, 220.0], [19.0, 222.0], [19.1, 230.0], [19.2, 235.0], [19.3, 240.0], [19.4, 245.0], [19.5, 247.0], [19.6, 250.0], [19.7, 253.0], [19.8, 257.0], [19.9, 259.0], [20.0, 263.0], [20.1, 266.0], [20.2, 268.0], [20.3, 274.0], [20.4, 277.0], [20.5, 279.0], [20.6, 283.0], [20.7, 286.0], [20.8, 289.0], [20.9, 292.0], [21.0, 294.0], [21.1, 297.0], [21.2, 298.0], [21.3, 301.0], [21.4, 303.0], [21.5, 304.0], [21.6, 307.0], [21.7, 309.0], [21.8, 311.0], [21.9, 312.0], [22.0, 314.0], [22.1, 315.0], [22.2, 316.0], [22.3, 317.0], [22.4, 319.0], [22.5, 319.0], [22.6, 320.0], [22.7, 321.0], [22.8, 322.0], [22.9, 323.0], [23.0, 324.0], [23.1, 325.0], [23.2, 326.0], [23.3, 326.0], [23.4, 327.0], [23.5, 328.0], [23.6, 329.0], [23.7, 330.0], [23.8, 331.0], [23.9, 331.0], [24.0, 332.0], [24.1, 334.0], [24.2, 335.0], [24.3, 336.0], [24.4, 337.0], [24.5, 337.0], [24.6, 339.0], [24.7, 340.0], [24.8, 342.0], [24.9, 343.0], [25.0, 344.0], [25.1, 345.0], [25.2, 345.0], [25.3, 346.0], [25.4, 347.0], [25.5, 348.0], [25.6, 349.0], [25.7, 350.0], [25.8, 351.0], [25.9, 352.0], [26.0, 352.0], [26.1, 353.0], [26.2, 354.0], [26.3, 355.0], [26.4, 355.0], [26.5, 356.0], [26.6, 357.0], [26.7, 357.0], [26.8, 358.0], [26.9, 358.0], [27.0, 359.0], [27.1, 360.0], [27.2, 360.0], [27.3, 361.0], [27.4, 361.0], [27.5, 362.0], [27.6, 362.0], [27.7, 363.0], [27.8, 363.0], [27.9, 364.0], [28.0, 364.0], [28.1, 365.0], [28.2, 365.0], [28.3, 366.0], [28.4, 367.0], [28.5, 367.0], [28.6, 368.0], [28.7, 368.0], [28.8, 369.0], [28.9, 370.0], [29.0, 370.0], [29.1, 371.0], [29.2, 372.0], [29.3, 372.0], [29.4, 373.0], [29.5, 374.0], [29.6, 374.0], [29.7, 375.0], [29.8, 376.0], [29.9, 377.0], [30.0, 378.0], [30.1, 378.0], [30.2, 379.0], [30.3, 379.0], [30.4, 380.0], [30.5, 380.0], [30.6, 381.0], [30.7, 382.0], [30.8, 382.0], [30.9, 382.0], [31.0, 383.0], [31.1, 383.0], [31.2, 384.0], [31.3, 384.0], [31.4, 385.0], [31.5, 385.0], [31.6, 385.0], [31.7, 386.0], [31.8, 386.0], [31.9, 387.0], [32.0, 388.0], [32.1, 388.0], [32.2, 389.0], [32.3, 390.0], [32.4, 390.0], [32.5, 391.0], [32.6, 392.0], [32.7, 392.0], [32.8, 393.0], [32.9, 394.0], [33.0, 394.0], [33.1, 395.0], [33.2, 396.0], [33.3, 396.0], [33.4, 397.0], [33.5, 398.0], [33.6, 398.0], [33.7, 399.0], [33.8, 399.0], [33.9, 400.0], [34.0, 401.0], [34.1, 402.0], [34.2, 403.0], [34.3, 404.0], [34.4, 404.0], [34.5, 405.0], [34.6, 405.0], [34.7, 406.0], [34.8, 406.0], [34.9, 407.0], [35.0, 407.0], [35.1, 408.0], [35.2, 408.0], [35.3, 409.0], [35.4, 409.0], [35.5, 410.0], [35.6, 411.0], [35.7, 411.0], [35.8, 412.0], [35.9, 412.0], [36.0, 413.0], [36.1, 413.0], [36.2, 414.0], [36.3, 415.0], [36.4, 415.0], [36.5, 416.0], [36.6, 417.0], [36.7, 417.0], [36.8, 418.0], [36.9, 418.0], [37.0, 419.0], [37.1, 419.0], [37.2, 420.0], [37.3, 421.0], [37.4, 421.0], [37.5, 422.0], [37.6, 423.0], [37.7, 423.0], [37.8, 424.0], [37.9, 424.0], [38.0, 425.0], [38.1, 426.0], [38.2, 427.0], [38.3, 427.0], [38.4, 428.0], [38.5, 428.0], [38.6, 429.0], [38.7, 430.0], [38.8, 431.0], [38.9, 431.0], [39.0, 432.0], [39.1, 432.0], [39.2, 433.0], [39.3, 435.0], [39.4, 435.0], [39.5, 436.0], [39.6, 436.0], [39.7, 437.0], [39.8, 438.0], [39.9, 438.0], [40.0, 439.0], [40.1, 440.0], [40.2, 441.0], [40.3, 442.0], [40.4, 443.0], [40.5, 444.0], [40.6, 445.0], [40.7, 445.0], [40.8, 446.0], [40.9, 447.0], [41.0, 447.0], [41.1, 448.0], [41.2, 449.0], [41.3, 450.0], [41.4, 450.0], [41.5, 451.0], [41.6, 452.0], [41.7, 452.0], [41.8, 453.0], [41.9, 454.0], [42.0, 455.0], [42.1, 455.0], [42.2, 456.0], [42.3, 457.0], [42.4, 458.0], [42.5, 459.0], [42.6, 460.0], [42.7, 460.0], [42.8, 461.0], [42.9, 462.0], [43.0, 463.0], [43.1, 463.0], [43.2, 464.0], [43.3, 465.0], [43.4, 466.0], [43.5, 466.0], [43.6, 467.0], [43.7, 468.0], [43.8, 468.0], [43.9, 469.0], [44.0, 470.0], [44.1, 471.0], [44.2, 472.0], [44.3, 473.0], [44.4, 473.0], [44.5, 474.0], [44.6, 474.0], [44.7, 475.0], [44.8, 476.0], [44.9, 477.0], [45.0, 477.0], [45.1, 478.0], [45.2, 479.0], [45.3, 479.0], [45.4, 480.0], [45.5, 481.0], [45.6, 481.0], [45.7, 482.0], [45.8, 483.0], [45.9, 483.0], [46.0, 484.0], [46.1, 484.0], [46.2, 485.0], [46.3, 486.0], [46.4, 486.0], [46.5, 487.0], [46.6, 488.0], [46.7, 488.0], [46.8, 489.0], [46.9, 489.0], [47.0, 490.0], [47.1, 490.0], [47.2, 491.0], [47.3, 492.0], [47.4, 492.0], [47.5, 493.0], [47.6, 494.0], [47.7, 494.0], [47.8, 495.0], [47.9, 495.0], [48.0, 496.0], [48.1, 497.0], [48.2, 497.0], [48.3, 498.0], [48.4, 498.0], [48.5, 499.0], [48.6, 500.0], [48.7, 500.0], [48.8, 500.0], [48.9, 501.0], [49.0, 502.0], [49.1, 502.0], [49.2, 503.0], [49.3, 503.0], [49.4, 504.0], [49.5, 504.0], [49.6, 505.0], [49.7, 505.0], [49.8, 506.0], [49.9, 506.0], [50.0, 507.0], [50.1, 507.0], [50.2, 508.0], [50.3, 509.0], [50.4, 509.0], [50.5, 509.0], [50.6, 510.0], [50.7, 510.0], [50.8, 511.0], [50.9, 511.0], [51.0, 512.0], [51.1, 512.0], [51.2, 513.0], [51.3, 513.0], [51.4, 514.0], [51.5, 514.0], [51.6, 515.0], [51.7, 515.0], [51.8, 516.0], [51.9, 517.0], [52.0, 517.0], [52.1, 518.0], [52.2, 518.0], [52.3, 519.0], [52.4, 519.0], [52.5, 520.0], [52.6, 520.0], [52.7, 521.0], [52.8, 521.0], [52.9, 522.0], [53.0, 523.0], [53.1, 524.0], [53.2, 524.0], [53.3, 525.0], [53.4, 525.0], [53.5, 526.0], [53.6, 527.0], [53.7, 527.0], [53.8, 528.0], [53.9, 528.0], [54.0, 529.0], [54.1, 529.0], [54.2, 530.0], [54.3, 531.0], [54.4, 531.0], [54.5, 532.0], [54.6, 532.0], [54.7, 533.0], [54.8, 533.0], [54.9, 534.0], [55.0, 534.0], [55.1, 535.0], [55.2, 535.0], [55.3, 536.0], [55.4, 536.0], [55.5, 537.0], [55.6, 538.0], [55.7, 538.0], [55.8, 539.0], [55.9, 539.0], [56.0, 539.0], [56.1, 540.0], [56.2, 541.0], [56.3, 541.0], [56.4, 542.0], [56.5, 543.0], [56.6, 543.0], [56.7, 544.0], [56.8, 544.0], [56.9, 545.0], [57.0, 545.0], [57.1, 546.0], [57.2, 546.0], [57.3, 547.0], [57.4, 547.0], [57.5, 548.0], [57.6, 548.0], [57.7, 549.0], [57.8, 550.0], [57.9, 550.0], [58.0, 551.0], [58.1, 551.0], [58.2, 552.0], [58.3, 553.0], [58.4, 553.0], [58.5, 554.0], [58.6, 554.0], [58.7, 555.0], [58.8, 555.0], [58.9, 556.0], [59.0, 557.0], [59.1, 557.0], [59.2, 558.0], [59.3, 558.0], [59.4, 559.0], [59.5, 559.0], [59.6, 560.0], [59.7, 561.0], [59.8, 561.0], [59.9, 562.0], [60.0, 562.0], [60.1, 563.0], [60.2, 564.0], [60.3, 564.0], [60.4, 565.0], [60.5, 565.0], [60.6, 566.0], [60.7, 566.0], [60.8, 567.0], [60.9, 567.0], [61.0, 568.0], [61.1, 569.0], [61.2, 569.0], [61.3, 570.0], [61.4, 570.0], [61.5, 571.0], [61.6, 571.0], [61.7, 572.0], [61.8, 573.0], [61.9, 573.0], [62.0, 574.0], [62.1, 574.0], [62.2, 575.0], [62.3, 575.0], [62.4, 576.0], [62.5, 576.0], [62.6, 577.0], [62.7, 577.0], [62.8, 577.0], [62.9, 578.0], [63.0, 578.0], [63.1, 579.0], [63.2, 579.0], [63.3, 579.0], [63.4, 580.0], [63.5, 580.0], [63.6, 581.0], [63.7, 581.0], [63.8, 581.0], [63.9, 582.0], [64.0, 582.0], [64.1, 583.0], [64.2, 583.0], [64.3, 583.0], [64.4, 584.0], [64.5, 584.0], [64.6, 585.0], [64.7, 585.0], [64.8, 586.0], [64.9, 586.0], [65.0, 587.0], [65.1, 587.0], [65.2, 588.0], [65.3, 588.0], [65.4, 589.0], [65.5, 589.0], [65.6, 590.0], [65.7, 590.0], [65.8, 591.0], [65.9, 591.0], [66.0, 592.0], [66.1, 592.0], [66.2, 592.0], [66.3, 593.0], [66.4, 593.0], [66.5, 594.0], [66.6, 594.0], [66.7, 595.0], [66.8, 595.0], [66.9, 595.0], [67.0, 596.0], [67.1, 597.0], [67.2, 597.0], [67.3, 598.0], [67.4, 599.0], [67.5, 599.0], [67.6, 599.0], [67.7, 600.0], [67.8, 600.0], [67.9, 601.0], [68.0, 601.0], [68.1, 602.0], [68.2, 602.0], [68.3, 603.0], [68.4, 603.0], [68.5, 604.0], [68.6, 604.0], [68.7, 605.0], [68.8, 605.0], [68.9, 606.0], [69.0, 606.0], [69.1, 607.0], [69.2, 607.0], [69.3, 608.0], [69.4, 608.0], [69.5, 608.0], [69.6, 609.0], [69.7, 609.0], [69.8, 610.0], [69.9, 610.0], [70.0, 611.0], [70.1, 612.0], [70.2, 613.0], [70.3, 613.0], [70.4, 614.0], [70.5, 614.0], [70.6, 615.0], [70.7, 615.0], [70.8, 616.0], [70.9, 617.0], [71.0, 617.0], [71.1, 618.0], [71.2, 618.0], [71.3, 619.0], [71.4, 620.0], [71.5, 620.0], [71.6, 621.0], [71.7, 621.0], [71.8, 622.0], [71.9, 622.0], [72.0, 623.0], [72.1, 624.0], [72.2, 624.0], [72.3, 625.0], [72.4, 626.0], [72.5, 626.0], [72.6, 627.0], [72.7, 627.0], [72.8, 628.0], [72.9, 628.0], [73.0, 629.0], [73.1, 630.0], [73.2, 630.0], [73.3, 631.0], [73.4, 631.0], [73.5, 632.0], [73.6, 633.0], [73.7, 633.0], [73.8, 633.0], [73.9, 634.0], [74.0, 634.0], [74.1, 635.0], [74.2, 636.0], [74.3, 636.0], [74.4, 636.0], [74.5, 637.0], [74.6, 638.0], [74.7, 638.0], [74.8, 639.0], [74.9, 639.0], [75.0, 640.0], [75.1, 640.0], [75.2, 641.0], [75.3, 641.0], [75.4, 641.0], [75.5, 642.0], [75.6, 643.0], [75.7, 644.0], [75.8, 644.0], [75.9, 645.0], [76.0, 645.0], [76.1, 646.0], [76.2, 646.0], [76.3, 647.0], [76.4, 648.0], [76.5, 648.0], [76.6, 649.0], [76.7, 649.0], [76.8, 650.0], [76.9, 651.0], [77.0, 652.0], [77.1, 652.0], [77.2, 653.0], [77.3, 653.0], [77.4, 654.0], [77.5, 655.0], [77.6, 655.0], [77.7, 656.0], [77.8, 657.0], [77.9, 658.0], [78.0, 659.0], [78.1, 659.0], [78.2, 660.0], [78.3, 660.0], [78.4, 662.0], [78.5, 662.0], [78.6, 663.0], [78.7, 663.0], [78.8, 664.0], [78.9, 665.0], [79.0, 665.0], [79.1, 666.0], [79.2, 667.0], [79.3, 667.0], [79.4, 668.0], [79.5, 669.0], [79.6, 670.0], [79.7, 670.0], [79.8, 671.0], [79.9, 672.0], [80.0, 673.0], [80.1, 674.0], [80.2, 674.0], [80.3, 675.0], [80.4, 675.0], [80.5, 676.0], [80.6, 677.0], [80.7, 678.0], [80.8, 678.0], [80.9, 679.0], [81.0, 679.0], [81.1, 680.0], [81.2, 681.0], [81.3, 682.0], [81.4, 683.0], [81.5, 684.0], [81.6, 685.0], [81.7, 685.0], [81.8, 686.0], [81.9, 687.0], [82.0, 687.0], [82.1, 688.0], [82.2, 689.0], [82.3, 690.0], [82.4, 691.0], [82.5, 692.0], [82.6, 692.0], [82.7, 693.0], [82.8, 694.0], [82.9, 695.0], [83.0, 696.0], [83.1, 697.0], [83.2, 697.0], [83.3, 698.0], [83.4, 699.0], [83.5, 700.0], [83.6, 700.0], [83.7, 701.0], [83.8, 702.0], [83.9, 703.0], [84.0, 703.0], [84.1, 704.0], [84.2, 705.0], [84.3, 706.0], [84.4, 707.0], [84.5, 708.0], [84.6, 709.0], [84.7, 710.0], [84.8, 710.0], [84.9, 711.0], [85.0, 712.0], [85.1, 712.0], [85.2, 713.0], [85.3, 714.0], [85.4, 715.0], [85.5, 716.0], [85.6, 717.0], [85.7, 717.0], [85.8, 718.0], [85.9, 718.0], [86.0, 719.0], [86.1, 720.0], [86.2, 721.0], [86.3, 721.0], [86.4, 722.0], [86.5, 723.0], [86.6, 723.0], [86.7, 724.0], [86.8, 724.0], [86.9, 725.0], [87.0, 726.0], [87.1, 727.0], [87.2, 727.0], [87.3, 728.0], [87.4, 728.0], [87.5, 729.0], [87.6, 730.0], [87.7, 730.0], [87.8, 731.0], [87.9, 733.0], [88.0, 733.0], [88.1, 734.0], [88.2, 735.0], [88.3, 736.0], [88.4, 736.0], [88.5, 737.0], [88.6, 739.0], [88.7, 739.0], [88.8, 741.0], [88.9, 742.0], [89.0, 743.0], [89.1, 744.0], [89.2, 745.0], [89.3, 746.0], [89.4, 746.0], [89.5, 747.0], [89.6, 747.0], [89.7, 748.0], [89.8, 749.0], [89.9, 750.0], [90.0, 751.0], [90.1, 752.0], [90.2, 752.0], [90.3, 753.0], [90.4, 754.0], [90.5, 755.0], [90.6, 756.0], [90.7, 757.0], [90.8, 757.0], [90.9, 758.0], [91.0, 760.0], [91.1, 760.0], [91.2, 761.0], [91.3, 761.0], [91.4, 762.0], [91.5, 763.0], [91.6, 763.0], [91.7, 764.0], [91.8, 765.0], [91.9, 766.0], [92.0, 767.0], [92.1, 768.0], [92.2, 769.0], [92.3, 770.0], [92.4, 771.0], [92.5, 772.0], [92.6, 773.0], [92.7, 774.0], [92.8, 774.0], [92.9, 775.0], [93.0, 776.0], [93.1, 777.0], [93.2, 779.0], [93.3, 780.0], [93.4, 782.0], [93.5, 783.0], [93.6, 785.0], [93.7, 786.0], [93.8, 787.0], [93.9, 788.0], [94.0, 790.0], [94.1, 791.0], [94.2, 793.0], [94.3, 795.0], [94.4, 797.0], [94.5, 798.0], [94.6, 799.0], [94.7, 801.0], [94.8, 804.0], [94.9, 805.0], [95.0, 807.0], [95.1, 808.0], [95.2, 809.0], [95.3, 810.0], [95.4, 812.0], [95.5, 814.0], [95.6, 816.0], [95.7, 817.0], [95.8, 818.0], [95.9, 820.0], [96.0, 822.0], [96.1, 824.0], [96.2, 826.0], [96.3, 828.0], [96.4, 830.0], [96.5, 832.0], [96.6, 834.0], [96.7, 837.0], [96.8, 840.0], [96.9, 844.0], [97.0, 847.0], [97.1, 851.0], [97.2, 854.0], [97.3, 857.0], [97.4, 859.0], [97.5, 863.0], [97.6, 865.0], [97.7, 870.0], [97.8, 876.0], [97.9, 880.0], [98.0, 883.0], [98.1, 889.0], [98.2, 891.0], [98.3, 897.0], [98.4, 905.0], [98.5, 910.0], [98.6, 913.0], [98.7, 920.0], [98.8, 924.0], [98.9, 930.0], [99.0, 939.0], [99.1, 956.0], [99.2, 966.0], [99.3, 973.0], [99.4, 978.0], [99.5, 987.0], [99.6, 997.0], [99.7, 1022.0], [99.8, 1044.0], [99.9, 1068.0], [100.0, 1450.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2297.0, "series": [{"data": [[0.0, 896.0], [600.0, 1912.0], [700.0, 1343.0], [200.0, 387.0], [800.0, 447.0], [900.0, 157.0], [1000.0, 41.0], [1100.0, 2.0], [300.0, 1515.0], [1300.0, 1.0], [1400.0, 1.0], [400.0, 1774.0], [100.0, 1279.0], [500.0, 2297.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1400.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 5883.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6169.0, "series": [{"data": [[0.0, 5883.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6169.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 28.324207492795374, "minX": 1.796838E12, "maxY": 49.97941944401797, "series": [{"data": [[1.79683812E12, 49.74788528987003], [1.79683806E12, 49.97941944401797], [1.796838E12, 28.324207492795374]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683812E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 105.13333333333334, "minX": 1.0, "maxY": 787.0, "series": [{"data": [[32.0, 278.03846153846155], [33.0, 283.20833333333337], [2.0, 723.0], [34.0, 312.7307692307692], [35.0, 412.8571428571429], [36.0, 538.7272727272727], [37.0, 553.9090909090909], [38.0, 417.2631578947369], [39.0, 472.53333333333336], [40.0, 504.8823529411764], [41.0, 502.19047619047615], [42.0, 586.625], [43.0, 569.8333333333335], [44.0, 417.25], [45.0, 310.10344827586215], [46.0, 382.0909090909091], [47.0, 453.33333333333337], [48.0, 505.2142857142857], [49.0, 636.2222222222222], [50.0, 488.4178362053648], [4.0, 731.0], [5.0, 750.0], [6.0, 776.0], [7.0, 787.0], [8.0, 475.66666666666663], [10.0, 649.6666666666666], [11.0, 577.4285714285714], [12.0, 146.64705882352942], [13.0, 163.65625], [14.0, 134.09523809523807], [15.0, 231.53846153846155], [16.0, 335.0], [1.0, 716.0], [17.0, 275.5789473684211], [18.0, 155.1935483870968], [19.0, 105.13333333333334], [20.0, 244.304347826087], [21.0, 242.39999999999998], [22.0, 384.3333333333333], [23.0, 385.2105263157894], [24.0, 239.48387096774195], [25.0, 198.3913043478261], [26.0, 254.24], [27.0, 231.48000000000002], [28.0, 283.0], [29.0, 456.45454545454544], [30.0, 385.51612903225805], [31.0, 261.65217391304344]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.63931297709916, 478.32168934616857]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 2058.866666666667, "minX": 1.796838E12, "maxY": 30037.083333333332, "series": [{"data": [[1.79683812E12, 22358.85], [1.79683806E12, 30037.083333333332], [1.796838E12, 3201.766666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683812E12, 14379.433333333332], [1.79683806E12, 19315.966666666667], [1.796838E12, 2058.866666666667]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683812E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 286.6037463976945, "minX": 1.796838E12, "maxY": 533.4856612337517, "series": [{"data": [[1.79683812E12, 533.4856612337517], [1.79683806E12, 457.69083090155254], [1.796838E12, 286.6037463976945]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683812E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 286.56051873198834, "minX": 1.796838E12, "maxY": 533.4792655250684, "series": [{"data": [[1.79683812E12, 533.4792655250684], [1.79683806E12, 457.6782368299795], [1.796838E12, 286.56051873198834]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683812E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.9544047864658511, "minX": 1.796838E12, "maxY": 16.334293948126785, "series": [{"data": [[1.79683812E12, 0.9544047864658511], [1.79683806E12, 1.4375671939794208], [1.796838E12, 16.334293948126785]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683812E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 52.0, "minX": 1.796838E12, "maxY": 1450.0, "series": [{"data": [[1.79683812E12, 1450.0], [1.79683806E12, 1072.0], [1.796838E12, 1148.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683812E12, 757.0], [1.79683806E12, 754.0], [1.796838E12, 507.5]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683812E12, 957.039999999999], [1.79683806E12, 929.8800000000001], [1.796838E12, 829.7499999999966]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683812E12, 806.0], [1.79683806E12, 812.0], [1.796838E12, 547.25]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683812E12, 239.0], [1.79683806E12, 65.0], [1.796838E12, 52.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683812E12, 523.0], [1.79683806E12, 517.0], [1.796838E12, 252.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683812E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 86.0, "minX": 4.0, "maxY": 958.5, "series": [{"data": [[535.0, 90.0], [4.0, 297.5], [47.0, 906.0], [48.0, 810.5], [52.0, 674.5], [54.0, 958.5], [57.0, 745.0], [61.0, 803.0], [62.0, 724.0], [63.0, 747.0], [64.0, 751.5], [65.0, 764.0], [67.0, 710.0], [69.0, 675.0], [68.0, 736.5], [71.0, 599.0], [73.0, 645.5], [75.0, 695.0], [72.0, 713.5], [74.0, 725.5], [76.0, 631.0], [77.0, 693.0], [78.0, 568.0], [79.0, 617.0], [83.0, 543.5], [82.0, 581.5], [81.0, 543.0], [80.0, 647.0], [87.0, 593.0], [84.0, 452.5], [86.0, 574.0], [85.0, 625.5], [91.0, 551.5], [89.0, 544.0], [90.0, 576.5], [88.0, 543.5], [95.0, 490.0], [92.0, 480.0], [94.0, 574.5], [93.0, 539.0], [98.0, 503.0], [97.0, 526.0], [101.0, 374.0], [103.0, 481.0], [100.0, 426.0], [102.0, 438.5], [105.0, 492.0], [110.0, 392.0], [108.0, 500.5], [109.0, 427.5], [111.0, 462.0], [113.0, 346.0], [114.0, 387.0], [116.0, 354.5], [123.0, 497.0], [120.0, 396.5], [125.0, 380.0], [126.0, 350.5], [136.0, 371.5], [274.0, 178.0], [303.0, 161.0], [420.0, 110.0], [464.0, 86.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 535.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 86.0, "minX": 4.0, "maxY": 958.5, "series": [{"data": [[535.0, 90.0], [4.0, 297.5], [47.0, 906.0], [48.0, 810.5], [52.0, 674.5], [54.0, 958.5], [57.0, 745.0], [61.0, 803.0], [62.0, 724.0], [63.0, 747.0], [64.0, 751.5], [65.0, 764.0], [67.0, 710.0], [69.0, 675.0], [68.0, 736.5], [71.0, 599.0], [73.0, 645.5], [75.0, 695.0], [72.0, 713.5], [74.0, 725.5], [76.0, 631.0], [77.0, 693.0], [78.0, 568.0], [79.0, 617.0], [83.0, 543.5], [82.0, 581.5], [81.0, 543.0], [80.0, 647.0], [87.0, 593.0], [84.0, 452.5], [86.0, 574.0], [85.0, 625.5], [91.0, 551.5], [89.0, 544.0], [90.0, 576.5], [88.0, 543.5], [95.0, 490.0], [92.0, 480.0], [94.0, 574.5], [93.0, 539.0], [98.0, 503.0], [97.0, 526.0], [101.0, 374.0], [103.0, 481.0], [100.0, 426.0], [102.0, 438.5], [105.0, 492.0], [110.0, 392.0], [108.0, 500.5], [109.0, 427.5], [111.0, 462.0], [113.0, 346.0], [114.0, 387.0], [116.0, 354.5], [123.0, 497.0], [120.0, 396.5], [125.0, 380.0], [126.0, 350.5], [136.0, 371.5], [274.0, 178.0], [303.0, 161.0], [420.0, 110.0], [464.0, 86.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 535.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 12.333333333333334, "minX": 1.796838E12, "maxY": 108.58333333333333, "series": [{"data": [[1.79683812E12, 79.95], [1.79683806E12, 108.58333333333333], [1.796838E12, 12.333333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683812E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 11.566666666666666, "minX": 1.796838E12, "maxY": 108.51666666666667, "series": [{"data": [[1.79683812E12, 80.78333333333333], [1.79683806E12, 108.51666666666667], [1.796838E12, 11.566666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683812E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 11.566666666666666, "minX": 1.796838E12, "maxY": 108.51666666666667, "series": [{"data": [[1.79683812E12, 80.78333333333333], [1.79683806E12, 108.51666666666667], [1.796838E12, 11.566666666666666]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683812E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 11.566666666666666, "minX": 1.796838E12, "maxY": 108.51666666666667, "series": [{"data": [[1.79683812E12, 80.78333333333333], [1.79683806E12, 108.51666666666667], [1.796838E12, 11.566666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683812E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

