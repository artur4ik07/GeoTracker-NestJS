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
        data: {"result": {"minY": 41.0, "minX": 0.0, "maxY": 1657.0, "series": [{"data": [[0.0, 41.0], [0.1, 54.0], [0.2, 60.0], [0.3, 70.0], [0.4, 79.0], [0.5, 82.0], [0.6, 86.0], [0.7, 89.0], [0.8, 93.0], [0.9, 96.0], [1.0, 99.0], [1.1, 102.0], [1.2, 105.0], [1.3, 108.0], [1.4, 112.0], [1.5, 117.0], [1.6, 121.0], [1.7, 123.0], [1.8, 128.0], [1.9, 132.0], [2.0, 140.0], [2.1, 146.0], [2.2, 157.0], [2.3, 163.0], [2.4, 171.0], [2.5, 182.0], [2.6, 197.0], [2.7, 214.0], [2.8, 232.0], [2.9, 241.0], [3.0, 255.0], [3.1, 282.0], [3.2, 296.0], [3.3, 301.0], [3.4, 308.0], [3.5, 315.0], [3.6, 318.0], [3.7, 322.0], [3.8, 324.0], [3.9, 327.0], [4.0, 329.0], [4.1, 332.0], [4.2, 333.0], [4.3, 335.0], [4.4, 336.0], [4.5, 338.0], [4.6, 339.0], [4.7, 340.0], [4.8, 341.0], [4.9, 342.0], [5.0, 343.0], [5.1, 344.0], [5.2, 345.0], [5.3, 346.0], [5.4, 346.0], [5.5, 347.0], [5.6, 348.0], [5.7, 349.0], [5.8, 349.0], [5.9, 350.0], [6.0, 351.0], [6.1, 351.0], [6.2, 351.0], [6.3, 352.0], [6.4, 353.0], [6.5, 354.0], [6.6, 355.0], [6.7, 356.0], [6.8, 357.0], [6.9, 357.0], [7.0, 358.0], [7.1, 359.0], [7.2, 360.0], [7.3, 361.0], [7.4, 361.0], [7.5, 362.0], [7.6, 362.0], [7.7, 363.0], [7.8, 363.0], [7.9, 364.0], [8.0, 364.0], [8.1, 365.0], [8.2, 365.0], [8.3, 366.0], [8.4, 366.0], [8.5, 367.0], [8.6, 367.0], [8.7, 368.0], [8.8, 368.0], [8.9, 369.0], [9.0, 369.0], [9.1, 369.0], [9.2, 370.0], [9.3, 370.0], [9.4, 371.0], [9.5, 371.0], [9.6, 371.0], [9.7, 372.0], [9.8, 372.0], [9.9, 372.0], [10.0, 373.0], [10.1, 373.0], [10.2, 373.0], [10.3, 374.0], [10.4, 374.0], [10.5, 374.0], [10.6, 374.0], [10.7, 375.0], [10.8, 375.0], [10.9, 376.0], [11.0, 376.0], [11.1, 376.0], [11.2, 376.0], [11.3, 377.0], [11.4, 377.0], [11.5, 377.0], [11.6, 377.0], [11.7, 378.0], [11.8, 378.0], [11.9, 378.0], [12.0, 379.0], [12.1, 379.0], [12.2, 379.0], [12.3, 379.0], [12.4, 380.0], [12.5, 380.0], [12.6, 380.0], [12.7, 380.0], [12.8, 380.0], [12.9, 381.0], [13.0, 381.0], [13.1, 381.0], [13.2, 381.0], [13.3, 381.0], [13.4, 382.0], [13.5, 382.0], [13.6, 382.0], [13.7, 382.0], [13.8, 383.0], [13.9, 383.0], [14.0, 383.0], [14.1, 383.0], [14.2, 384.0], [14.3, 384.0], [14.4, 384.0], [14.5, 384.0], [14.6, 385.0], [14.7, 385.0], [14.8, 385.0], [14.9, 385.0], [15.0, 385.0], [15.1, 386.0], [15.2, 386.0], [15.3, 386.0], [15.4, 387.0], [15.5, 387.0], [15.6, 387.0], [15.7, 387.0], [15.8, 388.0], [15.9, 388.0], [16.0, 388.0], [16.1, 388.0], [16.2, 389.0], [16.3, 389.0], [16.4, 389.0], [16.5, 389.0], [16.6, 389.0], [16.7, 390.0], [16.8, 390.0], [16.9, 390.0], [17.0, 390.0], [17.1, 390.0], [17.2, 391.0], [17.3, 391.0], [17.4, 391.0], [17.5, 391.0], [17.6, 392.0], [17.7, 392.0], [17.8, 392.0], [17.9, 392.0], [18.0, 392.0], [18.1, 393.0], [18.2, 393.0], [18.3, 393.0], [18.4, 393.0], [18.5, 393.0], [18.6, 394.0], [18.7, 394.0], [18.8, 394.0], [18.9, 394.0], [19.0, 395.0], [19.1, 395.0], [19.2, 395.0], [19.3, 395.0], [19.4, 395.0], [19.5, 396.0], [19.6, 396.0], [19.7, 396.0], [19.8, 396.0], [19.9, 396.0], [20.0, 397.0], [20.1, 397.0], [20.2, 397.0], [20.3, 397.0], [20.4, 397.0], [20.5, 397.0], [20.6, 398.0], [20.7, 398.0], [20.8, 398.0], [20.9, 398.0], [21.0, 398.0], [21.1, 398.0], [21.2, 399.0], [21.3, 399.0], [21.4, 399.0], [21.5, 399.0], [21.6, 399.0], [21.7, 399.0], [21.8, 400.0], [21.9, 400.0], [22.0, 400.0], [22.1, 400.0], [22.2, 400.0], [22.3, 401.0], [22.4, 401.0], [22.5, 401.0], [22.6, 401.0], [22.7, 401.0], [22.8, 402.0], [22.9, 402.0], [23.0, 402.0], [23.1, 402.0], [23.2, 402.0], [23.3, 402.0], [23.4, 403.0], [23.5, 403.0], [23.6, 403.0], [23.7, 403.0], [23.8, 403.0], [23.9, 403.0], [24.0, 404.0], [24.1, 404.0], [24.2, 404.0], [24.3, 404.0], [24.4, 404.0], [24.5, 404.0], [24.6, 405.0], [24.7, 405.0], [24.8, 405.0], [24.9, 405.0], [25.0, 405.0], [25.1, 405.0], [25.2, 406.0], [25.3, 406.0], [25.4, 406.0], [25.5, 406.0], [25.6, 406.0], [25.7, 406.0], [25.8, 407.0], [25.9, 407.0], [26.0, 407.0], [26.1, 407.0], [26.2, 407.0], [26.3, 407.0], [26.4, 408.0], [26.5, 408.0], [26.6, 408.0], [26.7, 408.0], [26.8, 408.0], [26.9, 409.0], [27.0, 409.0], [27.1, 409.0], [27.2, 409.0], [27.3, 409.0], [27.4, 409.0], [27.5, 409.0], [27.6, 410.0], [27.7, 410.0], [27.8, 410.0], [27.9, 410.0], [28.0, 410.0], [28.1, 410.0], [28.2, 411.0], [28.3, 411.0], [28.4, 411.0], [28.5, 411.0], [28.6, 411.0], [28.7, 412.0], [28.8, 412.0], [28.9, 412.0], [29.0, 412.0], [29.1, 412.0], [29.2, 412.0], [29.3, 412.0], [29.4, 413.0], [29.5, 413.0], [29.6, 413.0], [29.7, 413.0], [29.8, 413.0], [29.9, 414.0], [30.0, 414.0], [30.1, 414.0], [30.2, 414.0], [30.3, 415.0], [30.4, 415.0], [30.5, 415.0], [30.6, 415.0], [30.7, 416.0], [30.8, 416.0], [30.9, 416.0], [31.0, 416.0], [31.1, 417.0], [31.2, 417.0], [31.3, 417.0], [31.4, 417.0], [31.5, 418.0], [31.6, 418.0], [31.7, 418.0], [31.8, 418.0], [31.9, 418.0], [32.0, 419.0], [32.1, 419.0], [32.2, 419.0], [32.3, 419.0], [32.4, 419.0], [32.5, 420.0], [32.6, 420.0], [32.7, 420.0], [32.8, 420.0], [32.9, 420.0], [33.0, 421.0], [33.1, 421.0], [33.2, 421.0], [33.3, 422.0], [33.4, 422.0], [33.5, 422.0], [33.6, 422.0], [33.7, 423.0], [33.8, 423.0], [33.9, 423.0], [34.0, 423.0], [34.1, 424.0], [34.2, 424.0], [34.3, 424.0], [34.4, 424.0], [34.5, 425.0], [34.6, 425.0], [34.7, 425.0], [34.8, 425.0], [34.9, 425.0], [35.0, 426.0], [35.1, 426.0], [35.2, 426.0], [35.3, 426.0], [35.4, 426.0], [35.5, 427.0], [35.6, 427.0], [35.7, 427.0], [35.8, 428.0], [35.9, 428.0], [36.0, 428.0], [36.1, 428.0], [36.2, 428.0], [36.3, 429.0], [36.4, 429.0], [36.5, 429.0], [36.6, 429.0], [36.7, 430.0], [36.8, 430.0], [36.9, 430.0], [37.0, 431.0], [37.1, 431.0], [37.2, 431.0], [37.3, 431.0], [37.4, 431.0], [37.5, 432.0], [37.6, 432.0], [37.7, 432.0], [37.8, 432.0], [37.9, 433.0], [38.0, 433.0], [38.1, 433.0], [38.2, 434.0], [38.3, 434.0], [38.4, 434.0], [38.5, 435.0], [38.6, 435.0], [38.7, 435.0], [38.8, 436.0], [38.9, 436.0], [39.0, 436.0], [39.1, 436.0], [39.2, 437.0], [39.3, 437.0], [39.4, 438.0], [39.5, 438.0], [39.6, 438.0], [39.7, 439.0], [39.8, 439.0], [39.9, 440.0], [40.0, 440.0], [40.1, 440.0], [40.2, 441.0], [40.3, 442.0], [40.4, 442.0], [40.5, 443.0], [40.6, 443.0], [40.7, 444.0], [40.8, 444.0], [40.9, 444.0], [41.0, 445.0], [41.1, 445.0], [41.2, 446.0], [41.3, 446.0], [41.4, 446.0], [41.5, 447.0], [41.6, 447.0], [41.7, 448.0], [41.8, 448.0], [41.9, 448.0], [42.0, 449.0], [42.1, 449.0], [42.2, 450.0], [42.3, 450.0], [42.4, 450.0], [42.5, 451.0], [42.6, 451.0], [42.7, 452.0], [42.8, 452.0], [42.9, 453.0], [43.0, 453.0], [43.1, 453.0], [43.2, 454.0], [43.3, 454.0], [43.4, 455.0], [43.5, 455.0], [43.6, 456.0], [43.7, 456.0], [43.8, 457.0], [43.9, 458.0], [44.0, 458.0], [44.1, 458.0], [44.2, 459.0], [44.3, 459.0], [44.4, 460.0], [44.5, 460.0], [44.6, 461.0], [44.7, 461.0], [44.8, 461.0], [44.9, 462.0], [45.0, 462.0], [45.1, 463.0], [45.2, 463.0], [45.3, 464.0], [45.4, 464.0], [45.5, 465.0], [45.6, 466.0], [45.7, 466.0], [45.8, 467.0], [45.9, 467.0], [46.0, 467.0], [46.1, 468.0], [46.2, 468.0], [46.3, 468.0], [46.4, 469.0], [46.5, 469.0], [46.6, 470.0], [46.7, 470.0], [46.8, 471.0], [46.9, 472.0], [47.0, 472.0], [47.1, 473.0], [47.2, 473.0], [47.3, 474.0], [47.4, 474.0], [47.5, 474.0], [47.6, 475.0], [47.7, 475.0], [47.8, 476.0], [47.9, 476.0], [48.0, 477.0], [48.1, 478.0], [48.2, 478.0], [48.3, 479.0], [48.4, 479.0], [48.5, 480.0], [48.6, 481.0], [48.7, 481.0], [48.8, 482.0], [48.9, 483.0], [49.0, 483.0], [49.1, 484.0], [49.2, 485.0], [49.3, 485.0], [49.4, 486.0], [49.5, 487.0], [49.6, 488.0], [49.7, 488.0], [49.8, 489.0], [49.9, 490.0], [50.0, 490.0], [50.1, 491.0], [50.2, 492.0], [50.3, 492.0], [50.4, 493.0], [50.5, 494.0], [50.6, 494.0], [50.7, 495.0], [50.8, 496.0], [50.9, 497.0], [51.0, 497.0], [51.1, 498.0], [51.2, 499.0], [51.3, 500.0], [51.4, 501.0], [51.5, 501.0], [51.6, 501.0], [51.7, 502.0], [51.8, 503.0], [51.9, 504.0], [52.0, 505.0], [52.1, 505.0], [52.2, 506.0], [52.3, 506.0], [52.4, 507.0], [52.5, 507.0], [52.6, 508.0], [52.7, 508.0], [52.8, 509.0], [52.9, 509.0], [53.0, 510.0], [53.1, 510.0], [53.2, 511.0], [53.3, 511.0], [53.4, 512.0], [53.5, 513.0], [53.6, 514.0], [53.7, 514.0], [53.8, 515.0], [53.9, 515.0], [54.0, 516.0], [54.1, 516.0], [54.2, 517.0], [54.3, 518.0], [54.4, 519.0], [54.5, 520.0], [54.6, 520.0], [54.7, 522.0], [54.8, 522.0], [54.9, 522.0], [55.0, 523.0], [55.1, 524.0], [55.2, 525.0], [55.3, 526.0], [55.4, 526.0], [55.5, 527.0], [55.6, 528.0], [55.7, 528.0], [55.8, 530.0], [55.9, 530.0], [56.0, 531.0], [56.1, 531.0], [56.2, 532.0], [56.3, 533.0], [56.4, 534.0], [56.5, 534.0], [56.6, 535.0], [56.7, 535.0], [56.8, 537.0], [56.9, 537.0], [57.0, 538.0], [57.1, 538.0], [57.2, 539.0], [57.3, 539.0], [57.4, 540.0], [57.5, 541.0], [57.6, 541.0], [57.7, 542.0], [57.8, 542.0], [57.9, 543.0], [58.0, 544.0], [58.1, 544.0], [58.2, 545.0], [58.3, 545.0], [58.4, 546.0], [58.5, 546.0], [58.6, 547.0], [58.7, 548.0], [58.8, 548.0], [58.9, 549.0], [59.0, 550.0], [59.1, 551.0], [59.2, 551.0], [59.3, 552.0], [59.4, 552.0], [59.5, 553.0], [59.6, 553.0], [59.7, 554.0], [59.8, 554.0], [59.9, 555.0], [60.0, 555.0], [60.1, 556.0], [60.2, 556.0], [60.3, 557.0], [60.4, 557.0], [60.5, 558.0], [60.6, 558.0], [60.7, 559.0], [60.8, 559.0], [60.9, 560.0], [61.0, 560.0], [61.1, 561.0], [61.2, 561.0], [61.3, 562.0], [61.4, 563.0], [61.5, 563.0], [61.6, 564.0], [61.7, 565.0], [61.8, 565.0], [61.9, 566.0], [62.0, 566.0], [62.1, 567.0], [62.2, 567.0], [62.3, 568.0], [62.4, 568.0], [62.5, 568.0], [62.6, 569.0], [62.7, 569.0], [62.8, 569.0], [62.9, 570.0], [63.0, 570.0], [63.1, 571.0], [63.2, 571.0], [63.3, 572.0], [63.4, 572.0], [63.5, 573.0], [63.6, 573.0], [63.7, 574.0], [63.8, 574.0], [63.9, 575.0], [64.0, 575.0], [64.1, 575.0], [64.2, 576.0], [64.3, 576.0], [64.4, 576.0], [64.5, 577.0], [64.6, 577.0], [64.7, 578.0], [64.8, 578.0], [64.9, 578.0], [65.0, 579.0], [65.1, 579.0], [65.2, 580.0], [65.3, 580.0], [65.4, 580.0], [65.5, 581.0], [65.6, 581.0], [65.7, 581.0], [65.8, 582.0], [65.9, 582.0], [66.0, 583.0], [66.1, 583.0], [66.2, 583.0], [66.3, 584.0], [66.4, 584.0], [66.5, 584.0], [66.6, 584.0], [66.7, 585.0], [66.8, 585.0], [66.9, 586.0], [67.0, 586.0], [67.1, 586.0], [67.2, 587.0], [67.3, 587.0], [67.4, 587.0], [67.5, 588.0], [67.6, 588.0], [67.7, 588.0], [67.8, 589.0], [67.9, 589.0], [68.0, 590.0], [68.1, 590.0], [68.2, 591.0], [68.3, 591.0], [68.4, 591.0], [68.5, 592.0], [68.6, 592.0], [68.7, 593.0], [68.8, 593.0], [68.9, 593.0], [69.0, 594.0], [69.1, 594.0], [69.2, 595.0], [69.3, 595.0], [69.4, 595.0], [69.5, 596.0], [69.6, 596.0], [69.7, 597.0], [69.8, 597.0], [69.9, 597.0], [70.0, 598.0], [70.1, 598.0], [70.2, 598.0], [70.3, 599.0], [70.4, 599.0], [70.5, 600.0], [70.6, 600.0], [70.7, 600.0], [70.8, 601.0], [70.9, 601.0], [71.0, 602.0], [71.1, 602.0], [71.2, 603.0], [71.3, 603.0], [71.4, 604.0], [71.5, 604.0], [71.6, 604.0], [71.7, 605.0], [71.8, 605.0], [71.9, 606.0], [72.0, 606.0], [72.1, 606.0], [72.2, 607.0], [72.3, 607.0], [72.4, 608.0], [72.5, 608.0], [72.6, 608.0], [72.7, 609.0], [72.8, 609.0], [72.9, 610.0], [73.0, 611.0], [73.1, 611.0], [73.2, 611.0], [73.3, 612.0], [73.4, 612.0], [73.5, 613.0], [73.6, 613.0], [73.7, 614.0], [73.8, 614.0], [73.9, 614.0], [74.0, 615.0], [74.1, 615.0], [74.2, 616.0], [74.3, 616.0], [74.4, 617.0], [74.5, 618.0], [74.6, 618.0], [74.7, 619.0], [74.8, 619.0], [74.9, 619.0], [75.0, 620.0], [75.1, 620.0], [75.2, 621.0], [75.3, 621.0], [75.4, 622.0], [75.5, 622.0], [75.6, 623.0], [75.7, 623.0], [75.8, 623.0], [75.9, 624.0], [76.0, 624.0], [76.1, 624.0], [76.2, 625.0], [76.3, 625.0], [76.4, 626.0], [76.5, 626.0], [76.6, 626.0], [76.7, 626.0], [76.8, 627.0], [76.9, 627.0], [77.0, 628.0], [77.1, 628.0], [77.2, 629.0], [77.3, 629.0], [77.4, 629.0], [77.5, 630.0], [77.6, 630.0], [77.7, 630.0], [77.8, 631.0], [77.9, 631.0], [78.0, 631.0], [78.1, 632.0], [78.2, 632.0], [78.3, 633.0], [78.4, 633.0], [78.5, 634.0], [78.6, 635.0], [78.7, 635.0], [78.8, 636.0], [78.9, 636.0], [79.0, 636.0], [79.1, 637.0], [79.2, 637.0], [79.3, 638.0], [79.4, 638.0], [79.5, 639.0], [79.6, 639.0], [79.7, 640.0], [79.8, 640.0], [79.9, 641.0], [80.0, 641.0], [80.1, 642.0], [80.2, 642.0], [80.3, 643.0], [80.4, 643.0], [80.5, 644.0], [80.6, 645.0], [80.7, 646.0], [80.8, 646.0], [80.9, 647.0], [81.0, 648.0], [81.1, 648.0], [81.2, 649.0], [81.3, 650.0], [81.4, 650.0], [81.5, 651.0], [81.6, 651.0], [81.7, 652.0], [81.8, 652.0], [81.9, 653.0], [82.0, 654.0], [82.1, 654.0], [82.2, 655.0], [82.3, 656.0], [82.4, 656.0], [82.5, 656.0], [82.6, 657.0], [82.7, 658.0], [82.8, 658.0], [82.9, 658.0], [83.0, 659.0], [83.1, 660.0], [83.2, 661.0], [83.3, 661.0], [83.4, 662.0], [83.5, 662.0], [83.6, 662.0], [83.7, 663.0], [83.8, 663.0], [83.9, 664.0], [84.0, 664.0], [84.1, 665.0], [84.2, 665.0], [84.3, 666.0], [84.4, 667.0], [84.5, 667.0], [84.6, 668.0], [84.7, 668.0], [84.8, 669.0], [84.9, 670.0], [85.0, 670.0], [85.1, 671.0], [85.2, 672.0], [85.3, 672.0], [85.4, 673.0], [85.5, 673.0], [85.6, 674.0], [85.7, 675.0], [85.8, 676.0], [85.9, 677.0], [86.0, 677.0], [86.1, 679.0], [86.2, 679.0], [86.3, 680.0], [86.4, 681.0], [86.5, 682.0], [86.6, 684.0], [86.7, 685.0], [86.8, 685.0], [86.9, 687.0], [87.0, 688.0], [87.1, 689.0], [87.2, 690.0], [87.3, 692.0], [87.4, 694.0], [87.5, 696.0], [87.6, 697.0], [87.7, 697.0], [87.8, 699.0], [87.9, 701.0], [88.0, 702.0], [88.1, 703.0], [88.2, 704.0], [88.3, 705.0], [88.4, 706.0], [88.5, 708.0], [88.6, 709.0], [88.7, 711.0], [88.8, 712.0], [88.9, 714.0], [89.0, 715.0], [89.1, 717.0], [89.2, 718.0], [89.3, 719.0], [89.4, 720.0], [89.5, 721.0], [89.6, 722.0], [89.7, 724.0], [89.8, 725.0], [89.9, 725.0], [90.0, 727.0], [90.1, 728.0], [90.2, 729.0], [90.3, 730.0], [90.4, 731.0], [90.5, 732.0], [90.6, 733.0], [90.7, 734.0], [90.8, 736.0], [90.9, 737.0], [91.0, 738.0], [91.1, 739.0], [91.2, 740.0], [91.3, 742.0], [91.4, 743.0], [91.5, 744.0], [91.6, 746.0], [91.7, 747.0], [91.8, 748.0], [91.9, 750.0], [92.0, 752.0], [92.1, 754.0], [92.2, 756.0], [92.3, 757.0], [92.4, 759.0], [92.5, 761.0], [92.6, 763.0], [92.7, 765.0], [92.8, 766.0], [92.9, 767.0], [93.0, 768.0], [93.1, 770.0], [93.2, 772.0], [93.3, 773.0], [93.4, 775.0], [93.5, 777.0], [93.6, 778.0], [93.7, 779.0], [93.8, 780.0], [93.9, 781.0], [94.0, 783.0], [94.1, 784.0], [94.2, 785.0], [94.3, 788.0], [94.4, 789.0], [94.5, 792.0], [94.6, 794.0], [94.7, 796.0], [94.8, 798.0], [94.9, 800.0], [95.0, 804.0], [95.1, 805.0], [95.2, 808.0], [95.3, 810.0], [95.4, 812.0], [95.5, 813.0], [95.6, 815.0], [95.7, 816.0], [95.8, 818.0], [95.9, 822.0], [96.0, 826.0], [96.1, 829.0], [96.2, 831.0], [96.3, 833.0], [96.4, 835.0], [96.5, 836.0], [96.6, 838.0], [96.7, 839.0], [96.8, 842.0], [96.9, 844.0], [97.0, 846.0], [97.1, 848.0], [97.2, 850.0], [97.3, 852.0], [97.4, 855.0], [97.5, 858.0], [97.6, 860.0], [97.7, 865.0], [97.8, 873.0], [97.9, 878.0], [98.0, 885.0], [98.1, 891.0], [98.2, 896.0], [98.3, 901.0], [98.4, 904.0], [98.5, 911.0], [98.6, 922.0], [98.7, 927.0], [98.8, 934.0], [98.9, 941.0], [99.0, 949.0], [99.1, 954.0], [99.2, 963.0], [99.3, 980.0], [99.4, 993.0], [99.5, 1006.0], [99.6, 1014.0], [99.7, 1039.0], [99.8, 1099.0], [99.9, 1225.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 3277.0, "series": [{"data": [[0.0, 112.0], [600.0, 1920.0], [700.0, 782.0], [200.0, 71.0], [800.0, 380.0], [900.0, 130.0], [1000.0, 38.0], [1100.0, 10.0], [300.0, 2047.0], [1200.0, 2.0], [1300.0, 2.0], [1400.0, 6.0], [1500.0, 1.0], [400.0, 3277.0], [100.0, 179.0], [1600.0, 1.0], [500.0, 2133.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1600.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5699.0, "series": [{"data": [[0.0, 5699.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5390.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 2.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 30.591499409681216, "minX": 1.7968551E12, "maxY": 50.0, "series": [{"data": [[1.7968551E12, 30.591499409681216], [1.79685522E12, 49.741731619970494], [1.79685516E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685522E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 110.69565217391306, "minX": 1.0, "maxY": 658.0, "series": [{"data": [[2.0, 657.0], [3.0, 658.0], [4.0, 656.0], [5.0, 605.0], [6.0, 609.0], [7.0, 606.0], [8.0, 408.8], [9.0, 200.5454545454545], [10.0, 117.6842105263158], [11.0, 159.40909090909093], [12.0, 110.69565217391306], [13.0, 151.06666666666666], [14.0, 331.0], [15.0, 235.25], [16.0, 133.35714285714283], [17.0, 131.48], [18.0, 129.65714285714284], [19.0, 127.18181818181817], [20.0, 242.125], [21.0, 269.55555555555554], [22.0, 149.5483870967742], [23.0, 202.96153846153848], [24.0, 204.7142857142857], [25.0, 231.2142857142857], [26.0, 258.0], [27.0, 386.75], [28.0, 287.79999999999995], [29.0, 343.375], [30.0, 377.57142857142856], [31.0, 369.85714285714283], [32.0, 327.6428571428571], [33.0, 406.66666666666663], [34.0, 573.8823529411766], [35.0, 616.3636363636365], [36.0, 460.5714285714286], [37.0, 651.6999999999999], [38.0, 534.695652173913], [39.0, 439.90909090909093], [40.0, 505.99999999999994], [41.0, 522.92], [42.0, 391.71428571428567], [43.0, 394.95238095238096], [44.0, 388.5217391304347], [45.0, 392.3846153846154], [46.0, 522.4285714285714], [47.0, 635.2], [48.0, 511.81481481481484], [49.0, 392.28], [50.0, 534.3944017883183], [1.0, 643.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.4072671535479, 518.7864033901391]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2470.4166666666665, "minX": 1.7968551E12, "maxY": 750213.9666666667, "series": [{"data": [[1.7968551E12, 115595.31666666667], [1.79685522E12, 647866.1333333333], [1.79685516E12, 750213.9666666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968551E12, 2470.4166666666665], [1.79685522E12, 13845.416666666666], [1.79685516E12, 16032.916666666666]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685522E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 342.38724911452147, "minX": 1.7968551E12, "maxY": 544.7660542113882, "series": [{"data": [[1.7968551E12, 342.38724911452147], [1.79685522E12, 520.1767432062339], [1.79685516E12, 544.7660542113882]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685522E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 342.34238488783944, "minX": 1.7968551E12, "maxY": 544.750773148991, "series": [{"data": [[1.7968551E12, 342.34238488783944], [1.79685522E12, 520.1645249631372], [1.79685516E12, 544.750773148991]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685522E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.7968551E12, "maxY": 16.67886658795748, "series": [{"data": [[1.7968551E12, 16.67886658795748], [1.79685522E12, 0.0], [1.79685516E12, 3.7364016736401733]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685522E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 41.0, "minX": 1.7968551E12, "maxY": 1657.0, "series": [{"data": [[1.7968551E12, 1106.0], [1.79685522E12, 949.0], [1.79685516E12, 1657.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968551E12, 646.2], [1.79685522E12, 732.0], [1.79685516E12, 727.1999999999998]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968551E12, 895.56], [1.79685522E12, 882.5199999999995], [1.79685516E12, 1006.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968551E12, 740.5999999999999], [1.79685522E12, 782.5999999999995], [1.79685516E12, 835.0999999999995]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968551E12, 41.0], [1.79685522E12, 298.0], [1.79685516E12, 333.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968551E12, 351.0], [1.79685522E12, 483.0], [1.79685516E12, 516.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685522E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 69.0, "minX": 43.0, "maxY": 1027.0, "series": [{"data": [[43.0, 69.0], [45.0, 1027.0], [48.0, 405.0], [52.0, 828.0], [60.0, 746.0], [62.0, 379.0], [63.0, 760.0], [66.0, 831.5], [67.0, 689.0], [65.0, 564.0], [69.0, 581.0], [68.0, 473.5], [75.0, 412.5], [73.0, 612.0], [72.0, 580.5], [78.0, 465.5], [76.0, 719.5], [80.0, 714.0], [82.0, 619.5], [83.0, 705.0], [81.0, 403.0], [85.0, 103.0], [84.0, 646.0], [86.0, 617.0], [87.0, 570.0], [88.0, 595.0], [91.0, 573.0], [90.0, 435.5], [95.0, 505.0], [92.0, 459.0], [94.0, 442.5], [99.0, 444.0], [97.0, 515.5], [98.0, 468.5], [100.0, 402.0], [103.0, 497.0], [101.0, 503.0], [102.0, 425.5], [106.0, 430.0], [104.0, 431.0], [105.0, 451.0], [107.0, 435.0], [108.0, 454.0], [111.0, 448.0], [109.0, 417.0], [113.0, 423.0], [112.0, 406.5], [114.0, 400.0], [116.0, 440.5], [119.0, 403.0], [123.0, 392.0], [125.0, 354.0], [128.0, 409.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 128.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 69.0, "minX": 43.0, "maxY": 1027.0, "series": [{"data": [[43.0, 69.0], [45.0, 1027.0], [48.0, 405.0], [52.0, 828.0], [60.0, 746.0], [62.0, 379.0], [63.0, 760.0], [66.0, 831.5], [67.0, 689.0], [65.0, 564.0], [69.0, 581.0], [68.0, 473.5], [75.0, 412.5], [73.0, 612.0], [72.0, 580.5], [78.0, 465.5], [76.0, 719.5], [80.0, 714.0], [82.0, 619.5], [83.0, 705.0], [81.0, 403.0], [85.0, 103.0], [84.0, 646.0], [86.0, 617.0], [87.0, 570.0], [88.0, 595.0], [91.0, 573.0], [90.0, 435.5], [95.0, 505.0], [92.0, 459.0], [94.0, 442.5], [99.0, 444.0], [97.0, 515.5], [98.0, 468.5], [100.0, 402.0], [103.0, 497.0], [101.0, 503.0], [102.0, 425.5], [106.0, 430.0], [104.0, 431.0], [105.0, 451.0], [107.0, 435.0], [108.0, 454.0], [111.0, 448.0], [109.0, 417.0], [113.0, 423.0], [112.0, 406.5], [114.0, 400.0], [116.0, 440.5], [119.0, 403.0], [123.0, 392.0], [125.0, 354.0], [128.0, 409.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 128.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 14.933333333333334, "minX": 1.7968551E12, "maxY": 91.63333333333334, "series": [{"data": [[1.7968551E12, 14.933333333333334], [1.79685522E12, 78.28333333333333], [1.79685516E12, 91.63333333333334]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685522E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 14.116666666666667, "minX": 1.7968551E12, "maxY": 91.61666666666666, "series": [{"data": [[1.7968551E12, 14.116666666666667], [1.79685522E12, 79.11666666666666], [1.79685516E12, 91.61666666666666]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685522E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 14.116666666666667, "minX": 1.7968551E12, "maxY": 91.61666666666666, "series": [{"data": [[1.7968551E12, 14.116666666666667], [1.79685522E12, 79.11666666666666], [1.79685516E12, 91.61666666666666]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685522E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 14.116666666666667, "minX": 1.7968551E12, "maxY": 91.61666666666666, "series": [{"data": [[1.7968551E12, 14.116666666666667], [1.79685522E12, 79.11666666666666], [1.79685516E12, 91.61666666666666]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685522E12, "title": "Total Transactions Per Second"}},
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

