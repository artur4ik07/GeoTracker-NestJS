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
        data: {"result": {"minY": 40.0, "minX": 0.0, "maxY": 1329.0, "series": [{"data": [[0.0, 40.0], [0.1, 61.0], [0.2, 107.0], [0.3, 126.0], [0.4, 146.0], [0.5, 158.0], [0.6, 166.0], [0.7, 180.0], [0.8, 200.0], [0.9, 206.0], [1.0, 211.0], [1.1, 216.0], [1.2, 221.0], [1.3, 225.0], [1.4, 227.0], [1.5, 232.0], [1.6, 235.0], [1.7, 237.0], [1.8, 242.0], [1.9, 245.0], [2.0, 255.0], [2.1, 263.0], [2.2, 268.0], [2.3, 271.0], [2.4, 274.0], [2.5, 277.0], [2.6, 280.0], [2.7, 285.0], [2.8, 287.0], [2.9, 290.0], [3.0, 293.0], [3.1, 297.0], [3.2, 300.0], [3.3, 302.0], [3.4, 304.0], [3.5, 306.0], [3.6, 310.0], [3.7, 311.0], [3.8, 312.0], [3.9, 314.0], [4.0, 315.0], [4.1, 317.0], [4.2, 319.0], [4.3, 321.0], [4.4, 323.0], [4.5, 325.0], [4.6, 327.0], [4.7, 329.0], [4.8, 331.0], [4.9, 333.0], [5.0, 336.0], [5.1, 338.0], [5.2, 340.0], [5.3, 341.0], [5.4, 343.0], [5.5, 345.0], [5.6, 346.0], [5.7, 347.0], [5.8, 348.0], [5.9, 350.0], [6.0, 352.0], [6.1, 353.0], [6.2, 353.0], [6.3, 355.0], [6.4, 356.0], [6.5, 357.0], [6.6, 359.0], [6.7, 360.0], [6.8, 361.0], [6.9, 362.0], [7.0, 363.0], [7.1, 364.0], [7.2, 365.0], [7.3, 366.0], [7.4, 367.0], [7.5, 368.0], [7.6, 368.0], [7.7, 370.0], [7.8, 370.0], [7.9, 371.0], [8.0, 372.0], [8.1, 373.0], [8.2, 374.0], [8.3, 374.0], [8.4, 375.0], [8.5, 376.0], [8.6, 377.0], [8.7, 378.0], [8.8, 378.0], [8.9, 379.0], [9.0, 379.0], [9.1, 380.0], [9.2, 380.0], [9.3, 382.0], [9.4, 382.0], [9.5, 383.0], [9.6, 383.0], [9.7, 384.0], [9.8, 385.0], [9.9, 386.0], [10.0, 386.0], [10.1, 387.0], [10.2, 387.0], [10.3, 387.0], [10.4, 388.0], [10.5, 388.0], [10.6, 389.0], [10.7, 390.0], [10.8, 390.0], [10.9, 391.0], [11.0, 391.0], [11.1, 392.0], [11.2, 392.0], [11.3, 393.0], [11.4, 394.0], [11.5, 394.0], [11.6, 395.0], [11.7, 395.0], [11.8, 397.0], [11.9, 397.0], [12.0, 398.0], [12.1, 399.0], [12.2, 399.0], [12.3, 400.0], [12.4, 400.0], [12.5, 401.0], [12.6, 402.0], [12.7, 402.0], [12.8, 402.0], [12.9, 403.0], [13.0, 403.0], [13.1, 404.0], [13.2, 405.0], [13.3, 405.0], [13.4, 406.0], [13.5, 407.0], [13.6, 407.0], [13.7, 408.0], [13.8, 408.0], [13.9, 409.0], [14.0, 409.0], [14.1, 410.0], [14.2, 410.0], [14.3, 410.0], [14.4, 411.0], [14.5, 411.0], [14.6, 412.0], [14.7, 413.0], [14.8, 413.0], [14.9, 414.0], [15.0, 414.0], [15.1, 415.0], [15.2, 415.0], [15.3, 416.0], [15.4, 416.0], [15.5, 417.0], [15.6, 417.0], [15.7, 418.0], [15.8, 418.0], [15.9, 419.0], [16.0, 419.0], [16.1, 419.0], [16.2, 420.0], [16.3, 420.0], [16.4, 421.0], [16.5, 422.0], [16.6, 422.0], [16.7, 423.0], [16.8, 423.0], [16.9, 423.0], [17.0, 424.0], [17.1, 424.0], [17.2, 425.0], [17.3, 426.0], [17.4, 426.0], [17.5, 426.0], [17.6, 427.0], [17.7, 427.0], [17.8, 427.0], [17.9, 428.0], [18.0, 428.0], [18.1, 429.0], [18.2, 430.0], [18.3, 430.0], [18.4, 431.0], [18.5, 431.0], [18.6, 432.0], [18.7, 433.0], [18.8, 433.0], [18.9, 434.0], [19.0, 434.0], [19.1, 435.0], [19.2, 436.0], [19.3, 437.0], [19.4, 437.0], [19.5, 438.0], [19.6, 438.0], [19.7, 438.0], [19.8, 439.0], [19.9, 439.0], [20.0, 440.0], [20.1, 441.0], [20.2, 441.0], [20.3, 441.0], [20.4, 442.0], [20.5, 442.0], [20.6, 443.0], [20.7, 443.0], [20.8, 444.0], [20.9, 444.0], [21.0, 445.0], [21.1, 445.0], [21.2, 446.0], [21.3, 446.0], [21.4, 447.0], [21.5, 447.0], [21.6, 448.0], [21.7, 448.0], [21.8, 449.0], [21.9, 449.0], [22.0, 450.0], [22.1, 450.0], [22.2, 451.0], [22.3, 451.0], [22.4, 452.0], [22.5, 453.0], [22.6, 453.0], [22.7, 454.0], [22.8, 454.0], [22.9, 455.0], [23.0, 455.0], [23.1, 455.0], [23.2, 456.0], [23.3, 456.0], [23.4, 457.0], [23.5, 457.0], [23.6, 458.0], [23.7, 458.0], [23.8, 459.0], [23.9, 460.0], [24.0, 461.0], [24.1, 461.0], [24.2, 461.0], [24.3, 462.0], [24.4, 463.0], [24.5, 463.0], [24.6, 464.0], [24.7, 464.0], [24.8, 465.0], [24.9, 465.0], [25.0, 466.0], [25.1, 466.0], [25.2, 467.0], [25.3, 468.0], [25.4, 469.0], [25.5, 469.0], [25.6, 470.0], [25.7, 470.0], [25.8, 471.0], [25.9, 471.0], [26.0, 472.0], [26.1, 472.0], [26.2, 473.0], [26.3, 473.0], [26.4, 473.0], [26.5, 474.0], [26.6, 475.0], [26.7, 476.0], [26.8, 476.0], [26.9, 477.0], [27.0, 478.0], [27.1, 478.0], [27.2, 478.0], [27.3, 479.0], [27.4, 479.0], [27.5, 480.0], [27.6, 480.0], [27.7, 480.0], [27.8, 481.0], [27.9, 481.0], [28.0, 482.0], [28.1, 482.0], [28.2, 483.0], [28.3, 483.0], [28.4, 484.0], [28.5, 484.0], [28.6, 484.0], [28.7, 484.0], [28.8, 485.0], [28.9, 485.0], [29.0, 486.0], [29.1, 486.0], [29.2, 486.0], [29.3, 487.0], [29.4, 487.0], [29.5, 487.0], [29.6, 488.0], [29.7, 488.0], [29.8, 489.0], [29.9, 489.0], [30.0, 490.0], [30.1, 490.0], [30.2, 490.0], [30.3, 491.0], [30.4, 492.0], [30.5, 492.0], [30.6, 492.0], [30.7, 493.0], [30.8, 493.0], [30.9, 494.0], [31.0, 494.0], [31.1, 494.0], [31.2, 495.0], [31.3, 495.0], [31.4, 496.0], [31.5, 496.0], [31.6, 497.0], [31.7, 497.0], [31.8, 497.0], [31.9, 498.0], [32.0, 499.0], [32.1, 499.0], [32.2, 499.0], [32.3, 500.0], [32.4, 500.0], [32.5, 501.0], [32.6, 501.0], [32.7, 502.0], [32.8, 502.0], [32.9, 503.0], [33.0, 503.0], [33.1, 504.0], [33.2, 504.0], [33.3, 505.0], [33.4, 505.0], [33.5, 505.0], [33.6, 506.0], [33.7, 506.0], [33.8, 506.0], [33.9, 507.0], [34.0, 507.0], [34.1, 507.0], [34.2, 508.0], [34.3, 508.0], [34.4, 509.0], [34.5, 509.0], [34.6, 509.0], [34.7, 510.0], [34.8, 510.0], [34.9, 511.0], [35.0, 511.0], [35.1, 511.0], [35.2, 512.0], [35.3, 512.0], [35.4, 512.0], [35.5, 513.0], [35.6, 513.0], [35.7, 513.0], [35.8, 514.0], [35.9, 514.0], [36.0, 515.0], [36.1, 515.0], [36.2, 515.0], [36.3, 515.0], [36.4, 516.0], [36.5, 516.0], [36.6, 517.0], [36.7, 517.0], [36.8, 517.0], [36.9, 518.0], [37.0, 518.0], [37.1, 518.0], [37.2, 519.0], [37.3, 519.0], [37.4, 519.0], [37.5, 520.0], [37.6, 520.0], [37.7, 520.0], [37.8, 521.0], [37.9, 521.0], [38.0, 522.0], [38.1, 522.0], [38.2, 523.0], [38.3, 523.0], [38.4, 523.0], [38.5, 524.0], [38.6, 524.0], [38.7, 525.0], [38.8, 525.0], [38.9, 525.0], [39.0, 526.0], [39.1, 526.0], [39.2, 526.0], [39.3, 526.0], [39.4, 527.0], [39.5, 527.0], [39.6, 528.0], [39.7, 528.0], [39.8, 529.0], [39.9, 529.0], [40.0, 529.0], [40.1, 529.0], [40.2, 530.0], [40.3, 530.0], [40.4, 531.0], [40.5, 531.0], [40.6, 531.0], [40.7, 532.0], [40.8, 532.0], [40.9, 532.0], [41.0, 533.0], [41.1, 533.0], [41.2, 533.0], [41.3, 534.0], [41.4, 534.0], [41.5, 534.0], [41.6, 535.0], [41.7, 535.0], [41.8, 535.0], [41.9, 536.0], [42.0, 536.0], [42.1, 537.0], [42.2, 537.0], [42.3, 537.0], [42.4, 537.0], [42.5, 538.0], [42.6, 538.0], [42.7, 539.0], [42.8, 539.0], [42.9, 540.0], [43.0, 540.0], [43.1, 540.0], [43.2, 541.0], [43.3, 541.0], [43.4, 541.0], [43.5, 542.0], [43.6, 542.0], [43.7, 543.0], [43.8, 543.0], [43.9, 543.0], [44.0, 544.0], [44.1, 544.0], [44.2, 545.0], [44.3, 545.0], [44.4, 546.0], [44.5, 546.0], [44.6, 547.0], [44.7, 547.0], [44.8, 547.0], [44.9, 548.0], [45.0, 548.0], [45.1, 549.0], [45.2, 549.0], [45.3, 550.0], [45.4, 550.0], [45.5, 550.0], [45.6, 551.0], [45.7, 552.0], [45.8, 552.0], [45.9, 553.0], [46.0, 553.0], [46.1, 554.0], [46.2, 555.0], [46.3, 555.0], [46.4, 555.0], [46.5, 555.0], [46.6, 556.0], [46.7, 556.0], [46.8, 557.0], [46.9, 557.0], [47.0, 558.0], [47.1, 558.0], [47.2, 559.0], [47.3, 559.0], [47.4, 559.0], [47.5, 560.0], [47.6, 560.0], [47.7, 560.0], [47.8, 561.0], [47.9, 561.0], [48.0, 562.0], [48.1, 562.0], [48.2, 562.0], [48.3, 563.0], [48.4, 563.0], [48.5, 564.0], [48.6, 564.0], [48.7, 565.0], [48.8, 565.0], [48.9, 566.0], [49.0, 566.0], [49.1, 566.0], [49.2, 567.0], [49.3, 567.0], [49.4, 567.0], [49.5, 568.0], [49.6, 568.0], [49.7, 568.0], [49.8, 569.0], [49.9, 569.0], [50.0, 569.0], [50.1, 570.0], [50.2, 570.0], [50.3, 570.0], [50.4, 571.0], [50.5, 571.0], [50.6, 571.0], [50.7, 571.0], [50.8, 572.0], [50.9, 572.0], [51.0, 572.0], [51.1, 572.0], [51.2, 572.0], [51.3, 573.0], [51.4, 573.0], [51.5, 573.0], [51.6, 574.0], [51.7, 574.0], [51.8, 574.0], [51.9, 574.0], [52.0, 575.0], [52.1, 575.0], [52.2, 575.0], [52.3, 576.0], [52.4, 576.0], [52.5, 576.0], [52.6, 577.0], [52.7, 577.0], [52.8, 578.0], [52.9, 578.0], [53.0, 578.0], [53.1, 578.0], [53.2, 579.0], [53.3, 579.0], [53.4, 579.0], [53.5, 580.0], [53.6, 580.0], [53.7, 580.0], [53.8, 581.0], [53.9, 581.0], [54.0, 582.0], [54.1, 582.0], [54.2, 582.0], [54.3, 582.0], [54.4, 583.0], [54.5, 583.0], [54.6, 583.0], [54.7, 584.0], [54.8, 584.0], [54.9, 584.0], [55.0, 585.0], [55.1, 585.0], [55.2, 585.0], [55.3, 586.0], [55.4, 586.0], [55.5, 586.0], [55.6, 587.0], [55.7, 587.0], [55.8, 587.0], [55.9, 588.0], [56.0, 588.0], [56.1, 588.0], [56.2, 588.0], [56.3, 589.0], [56.4, 589.0], [56.5, 589.0], [56.6, 589.0], [56.7, 590.0], [56.8, 590.0], [56.9, 590.0], [57.0, 591.0], [57.1, 591.0], [57.2, 591.0], [57.3, 591.0], [57.4, 592.0], [57.5, 592.0], [57.6, 592.0], [57.7, 592.0], [57.8, 593.0], [57.9, 594.0], [58.0, 594.0], [58.1, 594.0], [58.2, 595.0], [58.3, 595.0], [58.4, 595.0], [58.5, 596.0], [58.6, 596.0], [58.7, 597.0], [58.8, 597.0], [58.9, 598.0], [59.0, 598.0], [59.1, 598.0], [59.2, 598.0], [59.3, 599.0], [59.4, 599.0], [59.5, 600.0], [59.6, 600.0], [59.7, 601.0], [59.8, 601.0], [59.9, 601.0], [60.0, 602.0], [60.1, 602.0], [60.2, 603.0], [60.3, 603.0], [60.4, 603.0], [60.5, 604.0], [60.6, 604.0], [60.7, 604.0], [60.8, 605.0], [60.9, 605.0], [61.0, 606.0], [61.1, 606.0], [61.2, 606.0], [61.3, 607.0], [61.4, 607.0], [61.5, 608.0], [61.6, 608.0], [61.7, 608.0], [61.8, 609.0], [61.9, 609.0], [62.0, 609.0], [62.1, 610.0], [62.2, 610.0], [62.3, 610.0], [62.4, 611.0], [62.5, 611.0], [62.6, 611.0], [62.7, 612.0], [62.8, 612.0], [62.9, 612.0], [63.0, 613.0], [63.1, 613.0], [63.2, 613.0], [63.3, 614.0], [63.4, 614.0], [63.5, 614.0], [63.6, 615.0], [63.7, 615.0], [63.8, 615.0], [63.9, 616.0], [64.0, 616.0], [64.1, 617.0], [64.2, 617.0], [64.3, 618.0], [64.4, 618.0], [64.5, 618.0], [64.6, 619.0], [64.7, 619.0], [64.8, 619.0], [64.9, 619.0], [65.0, 620.0], [65.1, 620.0], [65.2, 621.0], [65.3, 621.0], [65.4, 622.0], [65.5, 622.0], [65.6, 622.0], [65.7, 622.0], [65.8, 623.0], [65.9, 623.0], [66.0, 624.0], [66.1, 624.0], [66.2, 625.0], [66.3, 625.0], [66.4, 626.0], [66.5, 626.0], [66.6, 626.0], [66.7, 627.0], [66.8, 627.0], [66.9, 627.0], [67.0, 628.0], [67.1, 628.0], [67.2, 628.0], [67.3, 629.0], [67.4, 629.0], [67.5, 629.0], [67.6, 629.0], [67.7, 630.0], [67.8, 630.0], [67.9, 630.0], [68.0, 631.0], [68.1, 631.0], [68.2, 631.0], [68.3, 631.0], [68.4, 631.0], [68.5, 632.0], [68.6, 632.0], [68.7, 632.0], [68.8, 633.0], [68.9, 633.0], [69.0, 633.0], [69.1, 634.0], [69.2, 634.0], [69.3, 634.0], [69.4, 635.0], [69.5, 635.0], [69.6, 635.0], [69.7, 636.0], [69.8, 636.0], [69.9, 636.0], [70.0, 637.0], [70.1, 637.0], [70.2, 637.0], [70.3, 638.0], [70.4, 638.0], [70.5, 638.0], [70.6, 639.0], [70.7, 639.0], [70.8, 639.0], [70.9, 639.0], [71.0, 640.0], [71.1, 640.0], [71.2, 640.0], [71.3, 640.0], [71.4, 641.0], [71.5, 641.0], [71.6, 641.0], [71.7, 641.0], [71.8, 642.0], [71.9, 642.0], [72.0, 642.0], [72.1, 643.0], [72.2, 643.0], [72.3, 643.0], [72.4, 644.0], [72.5, 644.0], [72.6, 645.0], [72.7, 645.0], [72.8, 645.0], [72.9, 646.0], [73.0, 646.0], [73.1, 646.0], [73.2, 647.0], [73.3, 647.0], [73.4, 647.0], [73.5, 648.0], [73.6, 648.0], [73.7, 648.0], [73.8, 649.0], [73.9, 649.0], [74.0, 650.0], [74.1, 650.0], [74.2, 650.0], [74.3, 651.0], [74.4, 651.0], [74.5, 651.0], [74.6, 652.0], [74.7, 652.0], [74.8, 653.0], [74.9, 653.0], [75.0, 654.0], [75.1, 654.0], [75.2, 654.0], [75.3, 655.0], [75.4, 655.0], [75.5, 656.0], [75.6, 656.0], [75.7, 656.0], [75.8, 657.0], [75.9, 657.0], [76.0, 658.0], [76.1, 658.0], [76.2, 658.0], [76.3, 659.0], [76.4, 659.0], [76.5, 660.0], [76.6, 660.0], [76.7, 661.0], [76.8, 661.0], [76.9, 661.0], [77.0, 662.0], [77.1, 662.0], [77.2, 662.0], [77.3, 663.0], [77.4, 663.0], [77.5, 664.0], [77.6, 664.0], [77.7, 665.0], [77.8, 665.0], [77.9, 665.0], [78.0, 666.0], [78.1, 666.0], [78.2, 667.0], [78.3, 667.0], [78.4, 667.0], [78.5, 668.0], [78.6, 668.0], [78.7, 669.0], [78.8, 669.0], [78.9, 670.0], [79.0, 670.0], [79.1, 670.0], [79.2, 671.0], [79.3, 671.0], [79.4, 672.0], [79.5, 672.0], [79.6, 672.0], [79.7, 673.0], [79.8, 673.0], [79.9, 674.0], [80.0, 674.0], [80.1, 674.0], [80.2, 674.0], [80.3, 675.0], [80.4, 675.0], [80.5, 676.0], [80.6, 676.0], [80.7, 676.0], [80.8, 677.0], [80.9, 677.0], [81.0, 677.0], [81.1, 678.0], [81.2, 678.0], [81.3, 678.0], [81.4, 679.0], [81.5, 679.0], [81.6, 679.0], [81.7, 680.0], [81.8, 680.0], [81.9, 680.0], [82.0, 681.0], [82.1, 681.0], [82.2, 682.0], [82.3, 682.0], [82.4, 683.0], [82.5, 683.0], [82.6, 683.0], [82.7, 684.0], [82.8, 684.0], [82.9, 684.0], [83.0, 685.0], [83.1, 685.0], [83.2, 685.0], [83.3, 686.0], [83.4, 686.0], [83.5, 687.0], [83.6, 687.0], [83.7, 688.0], [83.8, 688.0], [83.9, 688.0], [84.0, 689.0], [84.1, 689.0], [84.2, 690.0], [84.3, 691.0], [84.4, 691.0], [84.5, 691.0], [84.6, 692.0], [84.7, 693.0], [84.8, 693.0], [84.9, 694.0], [85.0, 694.0], [85.1, 695.0], [85.2, 695.0], [85.3, 696.0], [85.4, 696.0], [85.5, 696.0], [85.6, 697.0], [85.7, 697.0], [85.8, 697.0], [85.9, 698.0], [86.0, 698.0], [86.1, 698.0], [86.2, 699.0], [86.3, 699.0], [86.4, 700.0], [86.5, 700.0], [86.6, 701.0], [86.7, 701.0], [86.8, 701.0], [86.9, 702.0], [87.0, 702.0], [87.1, 702.0], [87.2, 703.0], [87.3, 703.0], [87.4, 704.0], [87.5, 704.0], [87.6, 704.0], [87.7, 705.0], [87.8, 705.0], [87.9, 706.0], [88.0, 706.0], [88.1, 707.0], [88.2, 707.0], [88.3, 708.0], [88.4, 708.0], [88.5, 709.0], [88.6, 709.0], [88.7, 710.0], [88.8, 710.0], [88.9, 710.0], [89.0, 711.0], [89.1, 711.0], [89.2, 711.0], [89.3, 712.0], [89.4, 713.0], [89.5, 713.0], [89.6, 714.0], [89.7, 714.0], [89.8, 714.0], [89.9, 715.0], [90.0, 715.0], [90.1, 716.0], [90.2, 716.0], [90.3, 717.0], [90.4, 717.0], [90.5, 718.0], [90.6, 718.0], [90.7, 719.0], [90.8, 720.0], [90.9, 720.0], [91.0, 721.0], [91.1, 722.0], [91.2, 723.0], [91.3, 724.0], [91.4, 725.0], [91.5, 725.0], [91.6, 726.0], [91.7, 727.0], [91.8, 728.0], [91.9, 729.0], [92.0, 730.0], [92.1, 730.0], [92.2, 731.0], [92.3, 732.0], [92.4, 732.0], [92.5, 733.0], [92.6, 734.0], [92.7, 735.0], [92.8, 736.0], [92.9, 737.0], [93.0, 738.0], [93.1, 739.0], [93.2, 740.0], [93.3, 741.0], [93.4, 742.0], [93.5, 742.0], [93.6, 744.0], [93.7, 745.0], [93.8, 745.0], [93.9, 746.0], [94.0, 747.0], [94.1, 748.0], [94.2, 749.0], [94.3, 750.0], [94.4, 751.0], [94.5, 752.0], [94.6, 753.0], [94.7, 755.0], [94.8, 756.0], [94.9, 757.0], [95.0, 759.0], [95.1, 761.0], [95.2, 762.0], [95.3, 763.0], [95.4, 764.0], [95.5, 765.0], [95.6, 767.0], [95.7, 768.0], [95.8, 770.0], [95.9, 772.0], [96.0, 774.0], [96.1, 777.0], [96.2, 778.0], [96.3, 780.0], [96.4, 783.0], [96.5, 785.0], [96.6, 787.0], [96.7, 791.0], [96.8, 792.0], [96.9, 795.0], [97.0, 797.0], [97.1, 801.0], [97.2, 809.0], [97.3, 814.0], [97.4, 821.0], [97.5, 824.0], [97.6, 828.0], [97.7, 833.0], [97.8, 838.0], [97.9, 842.0], [98.0, 844.0], [98.1, 847.0], [98.2, 852.0], [98.3, 859.0], [98.4, 861.0], [98.5, 864.0], [98.6, 868.0], [98.7, 871.0], [98.8, 875.0], [98.9, 879.0], [99.0, 891.0], [99.1, 909.0], [99.2, 922.0], [99.3, 933.0], [99.4, 942.0], [99.5, 950.0], [99.6, 967.0], [99.7, 981.0], [99.8, 996.0], [99.9, 1136.0], [100.0, 1329.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2798.0, "series": [{"data": [[0.0, 20.0], [600.0, 2763.0], [700.0, 1103.0], [800.0, 206.0], [200.0, 245.0], [900.0, 79.0], [1000.0, 5.0], [1100.0, 13.0], [300.0, 928.0], [1200.0, 1.0], [1300.0, 1.0], [100.0, 62.0], [400.0, 2058.0], [500.0, 2798.0]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 3334.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6948.0, "series": [{"data": [[0.0, 3334.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 6948.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 46.83924549549549, "minX": 1.79683974E12, "maxY": 50.0, "series": [{"data": [[1.79683974E12, 46.83924549549549], [1.79683986E12, 49.19618169848583], [1.7968398E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683986E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 135.94444444444446, "minX": 1.0, "maxY": 895.909090909091, "series": [{"data": [[32.0, 250.2], [33.0, 373.42857142857144], [2.0, 533.0], [34.0, 518.1999999999999], [35.0, 486.590909090909], [36.0, 316.2857142857144], [37.0, 286.6086956521738], [38.0, 313.5], [39.0, 374.07142857142856], [40.0, 483.1538461538462], [41.0, 516.608695652174], [42.0, 459.2727272727273], [43.0, 468.8333333333333], [44.0, 572.3000000000002], [45.0, 583.4117647058823], [46.0, 631.375], [47.0, 684.5000000000002], [48.0, 687.5500000000001], [49.0, 627.3333333333335], [3.0, 534.0], [50.0, 570.0445780634459], [4.0, 540.0], [6.0, 540.0], [7.0, 444.0], [8.0, 453.0], [9.0, 449.0], [11.0, 895.909090909091], [12.0, 145.5], [13.0, 135.94444444444446], [14.0, 307.3333333333333], [15.0, 324.7647058823528], [16.0, 181.89999999999998], [1.0, 513.0], [17.0, 236.8125], [18.0, 187.26923076923077], [19.0, 173.41176470588235], [20.0, 285.2857142857143], [21.0, 413.0833333333333], [22.0, 357.8461538461538], [23.0, 321.06666666666666], [24.0, 357.76470588235287], [25.0, 363.2307692307692], [26.0, 312.81818181818187], [27.0, 479.0], [28.0, 634.25], [29.0, 400.3809523809524], [30.0, 340.7037037037037], [31.0, 251.36]], "isOverall": false, "label": "location", "isController": false}, {"data": [[48.78934059521485, 559.1499708227954]], "isOverall": false, "label": "location-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 4506.366666666667, "minX": 1.79683974E12, "maxY": 24038.616666666665, "series": [{"data": [[1.79683974E12, 16385.733333333334], [1.79683986E12, 7007.083333333333], [1.7968398E12, 24038.616666666665]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79683974E12, 10537.6], [1.79683986E12, 4506.366666666667], [1.7968398E12, 15459.3]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683986E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 536.2300112612616, "minX": 1.79683974E12, "maxY": 574.4075993091526, "series": [{"data": [[1.79683974E12, 536.2300112612616], [1.79683986E12, 560.4035549703747], [1.7968398E12, 574.4075993091526]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683986E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 536.1970720720725, "minX": 1.79683974E12, "maxY": 574.3937823834211, "series": [{"data": [[1.79683974E12, 536.1970720720725], [1.79683986E12, 560.3943383805149], [1.7968398E12, 574.3937823834211]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683986E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79683974E12, "maxY": 4.737049549549549, "series": [{"data": [[1.79683974E12, 4.737049549549549], [1.79683986E12, 0.0], [1.7968398E12, 3.8766071771253228]], "isOverall": false, "label": "location", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683986E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 40.0, "minX": 1.79683974E12, "maxY": 1329.0, "series": [{"data": [[1.79683974E12, 1182.0], [1.79683986E12, 962.0], [1.7968398E12, 1329.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79683974E12, 717.7000000000003], [1.79683986E12, 711.0], [1.7968398E12, 715.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79683974E12, 881.8799999999992], [1.79683986E12, 898.1999999999994], [1.7968398E12, 898.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79683974E12, 754.0], [1.79683986E12, 746.0], [1.7968398E12, 764.3999999999996]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79683974E12, 40.0], [1.79683986E12, 298.0], [1.7968398E12, 306.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79683974E12, 545.0], [1.79683986E12, 553.0], [1.7968398E12, 578.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683986E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 93.0, "minX": 33.0, "maxY": 861.5, "series": [{"data": [[33.0, 93.0], [48.0, 329.0], [56.0, 756.5], [60.0, 861.5], [62.0, 751.5], [66.0, 236.5], [64.0, 594.5], [67.0, 753.0], [68.0, 208.5], [69.0, 703.0], [71.0, 722.0], [70.0, 817.0], [75.0, 631.0], [72.0, 650.0], [73.0, 654.5], [74.0, 612.0], [78.0, 621.0], [77.0, 615.0], [79.0, 608.5], [76.0, 641.0], [80.0, 492.0], [82.0, 555.5], [81.0, 640.0], [83.0, 516.0], [87.0, 588.0], [85.0, 591.0], [84.0, 588.5], [86.0, 526.5], [90.0, 495.5], [88.0, 622.0], [89.0, 586.0], [91.0, 520.0], [92.0, 598.5], [94.0, 541.5], [95.0, 531.5], [93.0, 564.0], [97.0, 591.0], [96.0, 494.0], [102.0, 276.0], [101.0, 520.0], [100.0, 391.5], [103.0, 430.5], [107.0, 480.0], [106.0, 470.0], [104.0, 485.0], [110.0, 447.5], [108.0, 445.0], [109.0, 438.0], [112.0, 427.0], [114.0, 443.0], [119.0, 438.0], [117.0, 343.0], [120.0, 400.0], [123.0, 425.0], [133.0, 403.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 93.0, "minX": 33.0, "maxY": 861.5, "series": [{"data": [[33.0, 93.0], [48.0, 329.0], [56.0, 756.5], [60.0, 861.5], [62.0, 751.5], [66.0, 236.5], [64.0, 594.5], [67.0, 753.0], [68.0, 208.5], [69.0, 703.0], [71.0, 722.0], [70.0, 817.0], [75.0, 631.0], [72.0, 650.0], [73.0, 654.5], [74.0, 612.0], [78.0, 621.0], [77.0, 615.0], [79.0, 608.5], [76.0, 641.0], [80.0, 492.0], [82.0, 555.5], [81.0, 640.0], [83.0, 516.0], [87.0, 588.0], [85.0, 591.0], [84.0, 588.5], [86.0, 526.5], [90.0, 495.5], [88.0, 622.0], [89.0, 586.0], [91.0, 520.0], [92.0, 598.5], [94.0, 541.5], [95.0, 531.5], [93.0, 564.0], [97.0, 591.0], [96.0, 494.0], [102.0, 276.0], [101.0, 520.0], [100.0, 391.5], [103.0, 430.5], [107.0, 480.0], [106.0, 470.0], [104.0, 485.0], [110.0, 447.5], [108.0, 445.0], [109.0, 438.0], [112.0, 427.0], [114.0, 443.0], [119.0, 438.0], [117.0, 343.0], [120.0, 400.0], [123.0, 425.0], [133.0, 403.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 133.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 24.483333333333334, "minX": 1.79683974E12, "maxY": 86.85, "series": [{"data": [[1.79683974E12, 60.03333333333333], [1.79683986E12, 24.483333333333334], [1.7968398E12, 86.85]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683986E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 25.316666666666666, "minX": 1.79683974E12, "maxY": 86.85, "series": [{"data": [[1.79683974E12, 59.2], [1.79683986E12, 25.316666666666666], [1.7968398E12, 86.85]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683986E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 25.316666666666666, "minX": 1.79683974E12, "maxY": 86.85, "series": [{"data": [[1.79683974E12, 59.2], [1.79683986E12, 25.316666666666666], [1.7968398E12, 86.85]], "isOverall": false, "label": "location-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683986E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 25.316666666666666, "minX": 1.79683974E12, "maxY": 86.85, "series": [{"data": [[1.79683974E12, 59.2], [1.79683986E12, 25.316666666666666], [1.7968398E12, 86.85]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683986E12, "title": "Total Transactions Per Second"}},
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

