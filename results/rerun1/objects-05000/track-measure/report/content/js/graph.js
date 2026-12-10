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
        data: {"result": {"minY": 42.0, "minX": 0.0, "maxY": 2316.0, "series": [{"data": [[0.0, 42.0], [0.1, 53.0], [0.2, 64.0], [0.3, 71.0], [0.4, 78.0], [0.5, 81.0], [0.6, 88.0], [0.7, 99.0], [0.8, 110.0], [0.9, 122.0], [1.0, 137.0], [1.1, 166.0], [1.2, 182.0], [1.3, 193.0], [1.4, 197.0], [1.5, 203.0], [1.6, 208.0], [1.7, 211.0], [1.8, 214.0], [1.9, 216.0], [2.0, 227.0], [2.1, 239.0], [2.2, 242.0], [2.3, 261.0], [2.4, 267.0], [2.5, 277.0], [2.6, 285.0], [2.7, 286.0], [2.8, 289.0], [2.9, 292.0], [3.0, 298.0], [3.1, 301.0], [3.2, 306.0], [3.3, 315.0], [3.4, 321.0], [3.5, 322.0], [3.6, 324.0], [3.7, 325.0], [3.8, 326.0], [3.9, 328.0], [4.0, 329.0], [4.1, 331.0], [4.2, 332.0], [4.3, 333.0], [4.4, 335.0], [4.5, 336.0], [4.6, 337.0], [4.7, 337.0], [4.8, 338.0], [4.9, 339.0], [5.0, 341.0], [5.1, 342.0], [5.2, 343.0], [5.3, 344.0], [5.4, 345.0], [5.5, 346.0], [5.6, 347.0], [5.7, 348.0], [5.8, 349.0], [5.9, 349.0], [6.0, 350.0], [6.1, 351.0], [6.2, 352.0], [6.3, 352.0], [6.4, 353.0], [6.5, 353.0], [6.6, 354.0], [6.7, 354.0], [6.8, 355.0], [6.9, 355.0], [7.0, 356.0], [7.1, 356.0], [7.2, 356.0], [7.3, 357.0], [7.4, 357.0], [7.5, 358.0], [7.6, 358.0], [7.7, 358.0], [7.8, 359.0], [7.9, 359.0], [8.0, 359.0], [8.1, 360.0], [8.2, 360.0], [8.3, 361.0], [8.4, 361.0], [8.5, 361.0], [8.6, 361.0], [8.7, 361.0], [8.8, 362.0], [8.9, 362.0], [9.0, 362.0], [9.1, 363.0], [9.2, 363.0], [9.3, 363.0], [9.4, 364.0], [9.5, 364.0], [9.6, 365.0], [9.7, 365.0], [9.8, 365.0], [9.9, 366.0], [10.0, 366.0], [10.1, 367.0], [10.2, 367.0], [10.3, 367.0], [10.4, 367.0], [10.5, 368.0], [10.6, 368.0], [10.7, 369.0], [10.8, 369.0], [10.9, 369.0], [11.0, 369.0], [11.1, 370.0], [11.2, 370.0], [11.3, 370.0], [11.4, 370.0], [11.5, 371.0], [11.6, 371.0], [11.7, 371.0], [11.8, 371.0], [11.9, 372.0], [12.0, 372.0], [12.1, 372.0], [12.2, 372.0], [12.3, 373.0], [12.4, 373.0], [12.5, 373.0], [12.6, 373.0], [12.7, 374.0], [12.8, 374.0], [12.9, 374.0], [13.0, 374.0], [13.1, 375.0], [13.2, 375.0], [13.3, 375.0], [13.4, 375.0], [13.5, 375.0], [13.6, 376.0], [13.7, 376.0], [13.8, 376.0], [13.9, 376.0], [14.0, 376.0], [14.1, 377.0], [14.2, 377.0], [14.3, 377.0], [14.4, 377.0], [14.5, 378.0], [14.6, 378.0], [14.7, 378.0], [14.8, 378.0], [14.9, 379.0], [15.0, 379.0], [15.1, 379.0], [15.2, 379.0], [15.3, 379.0], [15.4, 379.0], [15.5, 380.0], [15.6, 380.0], [15.7, 380.0], [15.8, 380.0], [15.9, 380.0], [16.0, 381.0], [16.1, 381.0], [16.2, 381.0], [16.3, 381.0], [16.4, 381.0], [16.5, 381.0], [16.6, 382.0], [16.7, 382.0], [16.8, 382.0], [16.9, 382.0], [17.0, 382.0], [17.1, 383.0], [17.2, 383.0], [17.3, 383.0], [17.4, 383.0], [17.5, 384.0], [17.6, 384.0], [17.7, 384.0], [17.8, 384.0], [17.9, 384.0], [18.0, 384.0], [18.1, 385.0], [18.2, 385.0], [18.3, 385.0], [18.4, 385.0], [18.5, 385.0], [18.6, 386.0], [18.7, 386.0], [18.8, 386.0], [18.9, 386.0], [19.0, 386.0], [19.1, 387.0], [19.2, 387.0], [19.3, 387.0], [19.4, 387.0], [19.5, 387.0], [19.6, 388.0], [19.7, 388.0], [19.8, 388.0], [19.9, 388.0], [20.0, 388.0], [20.1, 388.0], [20.2, 389.0], [20.3, 389.0], [20.4, 389.0], [20.5, 389.0], [20.6, 390.0], [20.7, 390.0], [20.8, 390.0], [20.9, 390.0], [21.0, 390.0], [21.1, 390.0], [21.2, 391.0], [21.3, 391.0], [21.4, 391.0], [21.5, 391.0], [21.6, 391.0], [21.7, 391.0], [21.8, 392.0], [21.9, 392.0], [22.0, 392.0], [22.1, 392.0], [22.2, 392.0], [22.3, 393.0], [22.4, 393.0], [22.5, 393.0], [22.6, 393.0], [22.7, 393.0], [22.8, 394.0], [22.9, 394.0], [23.0, 394.0], [23.1, 394.0], [23.2, 394.0], [23.3, 394.0], [23.4, 395.0], [23.5, 395.0], [23.6, 395.0], [23.7, 395.0], [23.8, 395.0], [23.9, 395.0], [24.0, 396.0], [24.1, 396.0], [24.2, 396.0], [24.3, 396.0], [24.4, 396.0], [24.5, 397.0], [24.6, 397.0], [24.7, 397.0], [24.8, 397.0], [24.9, 397.0], [25.0, 397.0], [25.1, 398.0], [25.2, 398.0], [25.3, 398.0], [25.4, 398.0], [25.5, 398.0], [25.6, 398.0], [25.7, 399.0], [25.8, 399.0], [25.9, 399.0], [26.0, 399.0], [26.1, 399.0], [26.2, 400.0], [26.3, 400.0], [26.4, 400.0], [26.5, 400.0], [26.6, 400.0], [26.7, 400.0], [26.8, 401.0], [26.9, 401.0], [27.0, 401.0], [27.1, 401.0], [27.2, 401.0], [27.3, 401.0], [27.4, 402.0], [27.5, 402.0], [27.6, 402.0], [27.7, 402.0], [27.8, 402.0], [27.9, 403.0], [28.0, 403.0], [28.1, 403.0], [28.2, 403.0], [28.3, 403.0], [28.4, 404.0], [28.5, 404.0], [28.6, 404.0], [28.7, 404.0], [28.8, 404.0], [28.9, 404.0], [29.0, 405.0], [29.1, 405.0], [29.2, 405.0], [29.3, 405.0], [29.4, 405.0], [29.5, 406.0], [29.6, 406.0], [29.7, 406.0], [29.8, 406.0], [29.9, 407.0], [30.0, 407.0], [30.1, 407.0], [30.2, 407.0], [30.3, 407.0], [30.4, 407.0], [30.5, 408.0], [30.6, 408.0], [30.7, 408.0], [30.8, 408.0], [30.9, 409.0], [31.0, 409.0], [31.1, 409.0], [31.2, 409.0], [31.3, 409.0], [31.4, 409.0], [31.5, 409.0], [31.6, 410.0], [31.7, 410.0], [31.8, 410.0], [31.9, 410.0], [32.0, 411.0], [32.1, 411.0], [32.2, 411.0], [32.3, 411.0], [32.4, 412.0], [32.5, 412.0], [32.6, 412.0], [32.7, 412.0], [32.8, 413.0], [32.9, 413.0], [33.0, 413.0], [33.1, 413.0], [33.2, 414.0], [33.3, 414.0], [33.4, 414.0], [33.5, 415.0], [33.6, 415.0], [33.7, 415.0], [33.8, 415.0], [33.9, 415.0], [34.0, 416.0], [34.1, 416.0], [34.2, 417.0], [34.3, 417.0], [34.4, 417.0], [34.5, 417.0], [34.6, 418.0], [34.7, 418.0], [34.8, 418.0], [34.9, 419.0], [35.0, 419.0], [35.1, 419.0], [35.2, 420.0], [35.3, 420.0], [35.4, 420.0], [35.5, 420.0], [35.6, 421.0], [35.7, 421.0], [35.8, 422.0], [35.9, 422.0], [36.0, 422.0], [36.1, 423.0], [36.2, 423.0], [36.3, 423.0], [36.4, 424.0], [36.5, 424.0], [36.6, 424.0], [36.7, 425.0], [36.8, 425.0], [36.9, 425.0], [37.0, 426.0], [37.1, 426.0], [37.2, 426.0], [37.3, 427.0], [37.4, 427.0], [37.5, 427.0], [37.6, 428.0], [37.7, 428.0], [37.8, 428.0], [37.9, 429.0], [38.0, 429.0], [38.1, 430.0], [38.2, 430.0], [38.3, 431.0], [38.4, 432.0], [38.5, 432.0], [38.6, 432.0], [38.7, 433.0], [38.8, 434.0], [38.9, 434.0], [39.0, 435.0], [39.1, 435.0], [39.2, 435.0], [39.3, 436.0], [39.4, 436.0], [39.5, 437.0], [39.6, 437.0], [39.7, 437.0], [39.8, 438.0], [39.9, 438.0], [40.0, 439.0], [40.1, 439.0], [40.2, 440.0], [40.3, 440.0], [40.4, 441.0], [40.5, 441.0], [40.6, 441.0], [40.7, 442.0], [40.8, 442.0], [40.9, 443.0], [41.0, 443.0], [41.1, 444.0], [41.2, 444.0], [41.3, 444.0], [41.4, 445.0], [41.5, 446.0], [41.6, 446.0], [41.7, 447.0], [41.8, 447.0], [41.9, 447.0], [42.0, 448.0], [42.1, 448.0], [42.2, 448.0], [42.3, 449.0], [42.4, 449.0], [42.5, 450.0], [42.6, 450.0], [42.7, 451.0], [42.8, 451.0], [42.9, 452.0], [43.0, 453.0], [43.1, 453.0], [43.2, 454.0], [43.3, 454.0], [43.4, 454.0], [43.5, 455.0], [43.6, 455.0], [43.7, 456.0], [43.8, 456.0], [43.9, 457.0], [44.0, 458.0], [44.1, 459.0], [44.2, 459.0], [44.3, 460.0], [44.4, 460.0], [44.5, 461.0], [44.6, 462.0], [44.7, 462.0], [44.8, 463.0], [44.9, 463.0], [45.0, 464.0], [45.1, 464.0], [45.2, 465.0], [45.3, 465.0], [45.4, 466.0], [45.5, 467.0], [45.6, 467.0], [45.7, 468.0], [45.8, 468.0], [45.9, 469.0], [46.0, 469.0], [46.1, 470.0], [46.2, 470.0], [46.3, 471.0], [46.4, 472.0], [46.5, 473.0], [46.6, 473.0], [46.7, 474.0], [46.8, 474.0], [46.9, 475.0], [47.0, 476.0], [47.1, 476.0], [47.2, 477.0], [47.3, 478.0], [47.4, 478.0], [47.5, 479.0], [47.6, 480.0], [47.7, 480.0], [47.8, 481.0], [47.9, 482.0], [48.0, 483.0], [48.1, 483.0], [48.2, 484.0], [48.3, 485.0], [48.4, 486.0], [48.5, 487.0], [48.6, 488.0], [48.7, 489.0], [48.8, 489.0], [48.9, 490.0], [49.0, 491.0], [49.1, 491.0], [49.2, 492.0], [49.3, 493.0], [49.4, 493.0], [49.5, 494.0], [49.6, 494.0], [49.7, 495.0], [49.8, 496.0], [49.9, 497.0], [50.0, 497.0], [50.1, 498.0], [50.2, 499.0], [50.3, 500.0], [50.4, 500.0], [50.5, 501.0], [50.6, 501.0], [50.7, 502.0], [50.8, 503.0], [50.9, 504.0], [51.0, 504.0], [51.1, 505.0], [51.2, 506.0], [51.3, 506.0], [51.4, 507.0], [51.5, 508.0], [51.6, 509.0], [51.7, 509.0], [51.8, 510.0], [51.9, 511.0], [52.0, 511.0], [52.1, 512.0], [52.2, 513.0], [52.3, 514.0], [52.4, 514.0], [52.5, 515.0], [52.6, 517.0], [52.7, 517.0], [52.8, 518.0], [52.9, 518.0], [53.0, 519.0], [53.1, 519.0], [53.2, 520.0], [53.3, 520.0], [53.4, 521.0], [53.5, 522.0], [53.6, 522.0], [53.7, 523.0], [53.8, 524.0], [53.9, 524.0], [54.0, 525.0], [54.1, 526.0], [54.2, 526.0], [54.3, 527.0], [54.4, 527.0], [54.5, 528.0], [54.6, 528.0], [54.7, 529.0], [54.8, 529.0], [54.9, 530.0], [55.0, 530.0], [55.1, 531.0], [55.2, 532.0], [55.3, 532.0], [55.4, 533.0], [55.5, 534.0], [55.6, 535.0], [55.7, 535.0], [55.8, 536.0], [55.9, 536.0], [56.0, 537.0], [56.1, 537.0], [56.2, 537.0], [56.3, 538.0], [56.4, 539.0], [56.5, 539.0], [56.6, 539.0], [56.7, 540.0], [56.8, 540.0], [56.9, 541.0], [57.0, 541.0], [57.1, 542.0], [57.2, 543.0], [57.3, 543.0], [57.4, 544.0], [57.5, 544.0], [57.6, 545.0], [57.7, 545.0], [57.8, 546.0], [57.9, 546.0], [58.0, 547.0], [58.1, 547.0], [58.2, 548.0], [58.3, 548.0], [58.4, 549.0], [58.5, 549.0], [58.6, 550.0], [58.7, 550.0], [58.8, 551.0], [58.9, 551.0], [59.0, 551.0], [59.1, 552.0], [59.2, 552.0], [59.3, 553.0], [59.4, 553.0], [59.5, 554.0], [59.6, 554.0], [59.7, 555.0], [59.8, 555.0], [59.9, 556.0], [60.0, 556.0], [60.1, 557.0], [60.2, 557.0], [60.3, 557.0], [60.4, 558.0], [60.5, 558.0], [60.6, 559.0], [60.7, 559.0], [60.8, 560.0], [60.9, 560.0], [61.0, 561.0], [61.1, 561.0], [61.2, 562.0], [61.3, 562.0], [61.4, 562.0], [61.5, 563.0], [61.6, 563.0], [61.7, 564.0], [61.8, 564.0], [61.9, 564.0], [62.0, 565.0], [62.1, 565.0], [62.2, 566.0], [62.3, 566.0], [62.4, 566.0], [62.5, 567.0], [62.6, 567.0], [62.7, 567.0], [62.8, 568.0], [62.9, 568.0], [63.0, 568.0], [63.1, 569.0], [63.2, 570.0], [63.3, 570.0], [63.4, 571.0], [63.5, 571.0], [63.6, 572.0], [63.7, 572.0], [63.8, 572.0], [63.9, 573.0], [64.0, 573.0], [64.1, 574.0], [64.2, 574.0], [64.3, 575.0], [64.4, 575.0], [64.5, 576.0], [64.6, 576.0], [64.7, 576.0], [64.8, 577.0], [64.9, 577.0], [65.0, 578.0], [65.1, 578.0], [65.2, 578.0], [65.3, 579.0], [65.4, 579.0], [65.5, 580.0], [65.6, 580.0], [65.7, 581.0], [65.8, 581.0], [65.9, 581.0], [66.0, 582.0], [66.1, 582.0], [66.2, 582.0], [66.3, 583.0], [66.4, 583.0], [66.5, 583.0], [66.6, 584.0], [66.7, 584.0], [66.8, 584.0], [66.9, 584.0], [67.0, 585.0], [67.1, 585.0], [67.2, 585.0], [67.3, 585.0], [67.4, 586.0], [67.5, 586.0], [67.6, 586.0], [67.7, 587.0], [67.8, 587.0], [67.9, 587.0], [68.0, 588.0], [68.1, 588.0], [68.2, 589.0], [68.3, 589.0], [68.4, 589.0], [68.5, 590.0], [68.6, 590.0], [68.7, 590.0], [68.8, 591.0], [68.9, 591.0], [69.0, 591.0], [69.1, 592.0], [69.2, 593.0], [69.3, 593.0], [69.4, 593.0], [69.5, 594.0], [69.6, 594.0], [69.7, 595.0], [69.8, 595.0], [69.9, 596.0], [70.0, 596.0], [70.1, 597.0], [70.2, 597.0], [70.3, 598.0], [70.4, 598.0], [70.5, 598.0], [70.6, 599.0], [70.7, 600.0], [70.8, 600.0], [70.9, 600.0], [71.0, 601.0], [71.1, 601.0], [71.2, 601.0], [71.3, 602.0], [71.4, 603.0], [71.5, 603.0], [71.6, 603.0], [71.7, 604.0], [71.8, 604.0], [71.9, 605.0], [72.0, 605.0], [72.1, 606.0], [72.2, 606.0], [72.3, 606.0], [72.4, 607.0], [72.5, 607.0], [72.6, 608.0], [72.7, 609.0], [72.8, 610.0], [72.9, 610.0], [73.0, 611.0], [73.1, 611.0], [73.2, 612.0], [73.3, 612.0], [73.4, 613.0], [73.5, 613.0], [73.6, 614.0], [73.7, 614.0], [73.8, 615.0], [73.9, 615.0], [74.0, 616.0], [74.1, 616.0], [74.2, 617.0], [74.3, 618.0], [74.4, 618.0], [74.5, 618.0], [74.6, 619.0], [74.7, 619.0], [74.8, 620.0], [74.9, 620.0], [75.0, 621.0], [75.1, 621.0], [75.2, 622.0], [75.3, 622.0], [75.4, 623.0], [75.5, 623.0], [75.6, 624.0], [75.7, 624.0], [75.8, 625.0], [75.9, 625.0], [76.0, 626.0], [76.1, 626.0], [76.2, 626.0], [76.3, 627.0], [76.4, 627.0], [76.5, 628.0], [76.6, 628.0], [76.7, 628.0], [76.8, 629.0], [76.9, 629.0], [77.0, 630.0], [77.1, 631.0], [77.2, 632.0], [77.3, 632.0], [77.4, 633.0], [77.5, 634.0], [77.6, 634.0], [77.7, 635.0], [77.8, 636.0], [77.9, 636.0], [78.0, 637.0], [78.1, 637.0], [78.2, 638.0], [78.3, 638.0], [78.4, 639.0], [78.5, 640.0], [78.6, 640.0], [78.7, 641.0], [78.8, 642.0], [78.9, 643.0], [79.0, 643.0], [79.1, 644.0], [79.2, 644.0], [79.3, 645.0], [79.4, 646.0], [79.5, 647.0], [79.6, 647.0], [79.7, 648.0], [79.8, 649.0], [79.9, 649.0], [80.0, 650.0], [80.1, 651.0], [80.2, 652.0], [80.3, 653.0], [80.4, 654.0], [80.5, 654.0], [80.6, 656.0], [80.7, 657.0], [80.8, 657.0], [80.9, 658.0], [81.0, 659.0], [81.1, 660.0], [81.2, 661.0], [81.3, 662.0], [81.4, 663.0], [81.5, 664.0], [81.6, 665.0], [81.7, 666.0], [81.8, 667.0], [81.9, 668.0], [82.0, 668.0], [82.1, 669.0], [82.2, 670.0], [82.3, 671.0], [82.4, 671.0], [82.5, 672.0], [82.6, 673.0], [82.7, 674.0], [82.8, 675.0], [82.9, 676.0], [83.0, 677.0], [83.1, 678.0], [83.2, 679.0], [83.3, 680.0], [83.4, 681.0], [83.5, 682.0], [83.6, 682.0], [83.7, 684.0], [83.8, 685.0], [83.9, 685.0], [84.0, 687.0], [84.1, 688.0], [84.2, 689.0], [84.3, 690.0], [84.4, 691.0], [84.5, 691.0], [84.6, 692.0], [84.7, 693.0], [84.8, 694.0], [84.9, 695.0], [85.0, 696.0], [85.1, 697.0], [85.2, 698.0], [85.3, 699.0], [85.4, 700.0], [85.5, 702.0], [85.6, 703.0], [85.7, 704.0], [85.8, 705.0], [85.9, 706.0], [86.0, 707.0], [86.1, 708.0], [86.2, 709.0], [86.3, 710.0], [86.4, 711.0], [86.5, 712.0], [86.6, 713.0], [86.7, 714.0], [86.8, 716.0], [86.9, 718.0], [87.0, 720.0], [87.1, 721.0], [87.2, 722.0], [87.3, 723.0], [87.4, 725.0], [87.5, 727.0], [87.6, 728.0], [87.7, 730.0], [87.8, 732.0], [87.9, 734.0], [88.0, 735.0], [88.1, 738.0], [88.2, 741.0], [88.3, 742.0], [88.4, 745.0], [88.5, 747.0], [88.6, 749.0], [88.7, 752.0], [88.8, 754.0], [88.9, 758.0], [89.0, 760.0], [89.1, 761.0], [89.2, 763.0], [89.3, 765.0], [89.4, 767.0], [89.5, 769.0], [89.6, 772.0], [89.7, 773.0], [89.8, 775.0], [89.9, 778.0], [90.0, 781.0], [90.1, 782.0], [90.2, 784.0], [90.3, 785.0], [90.4, 788.0], [90.5, 791.0], [90.6, 793.0], [90.7, 794.0], [90.8, 796.0], [90.9, 797.0], [91.0, 798.0], [91.1, 800.0], [91.2, 802.0], [91.3, 804.0], [91.4, 805.0], [91.5, 807.0], [91.6, 810.0], [91.7, 812.0], [91.8, 813.0], [91.9, 815.0], [92.0, 816.0], [92.1, 817.0], [92.2, 819.0], [92.3, 821.0], [92.4, 822.0], [92.5, 823.0], [92.6, 827.0], [92.7, 829.0], [92.8, 831.0], [92.9, 832.0], [93.0, 835.0], [93.1, 837.0], [93.2, 838.0], [93.3, 840.0], [93.4, 843.0], [93.5, 846.0], [93.6, 848.0], [93.7, 850.0], [93.8, 852.0], [93.9, 855.0], [94.0, 856.0], [94.1, 858.0], [94.2, 859.0], [94.3, 860.0], [94.4, 862.0], [94.5, 864.0], [94.6, 867.0], [94.7, 869.0], [94.8, 871.0], [94.9, 873.0], [95.0, 875.0], [95.1, 877.0], [95.2, 880.0], [95.3, 882.0], [95.4, 884.0], [95.5, 887.0], [95.6, 889.0], [95.7, 891.0], [95.8, 892.0], [95.9, 895.0], [96.0, 897.0], [96.1, 900.0], [96.2, 903.0], [96.3, 906.0], [96.4, 909.0], [96.5, 911.0], [96.6, 913.0], [96.7, 915.0], [96.8, 917.0], [96.9, 919.0], [97.0, 923.0], [97.1, 925.0], [97.2, 928.0], [97.3, 932.0], [97.4, 935.0], [97.5, 939.0], [97.6, 941.0], [97.7, 945.0], [97.8, 948.0], [97.9, 950.0], [98.0, 953.0], [98.1, 956.0], [98.2, 962.0], [98.3, 966.0], [98.4, 970.0], [98.5, 978.0], [98.6, 982.0], [98.7, 987.0], [98.8, 992.0], [98.9, 997.0], [99.0, 1005.0], [99.1, 1012.0], [99.2, 1016.0], [99.3, 1032.0], [99.4, 1053.0], [99.5, 1059.0], [99.6, 1066.0], [99.7, 1072.0], [99.8, 1083.0], [99.9, 1093.0], [100.0, 2316.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 2628.0, "series": [{"data": [[0.0, 77.0], [2300.0, 1.0], [600.0, 1599.0], [700.0, 621.0], [800.0, 549.0], [200.0, 174.0], [900.0, 308.0], [1000.0, 111.0], [1100.0, 4.0], [300.0, 2518.0], [1200.0, 1.0], [100.0, 81.0], [400.0, 2628.0], [500.0, 2221.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 2300.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 1.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 5495.0, "series": [{"data": [[0.0, 5495.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5397.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 1.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 33.17761557177615, "minX": 1.79685192E12, "maxY": 50.0, "series": [{"data": [[1.79685204E12, 49.73553540587221], [1.79685192E12, 33.17761557177615], [1.79685198E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685204E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 99.66666666666664, "minX": 1.0, "maxY": 740.0833333333333, "series": [{"data": [[2.0, 464.0], [3.0, 366.0], [4.0, 359.0], [5.0, 361.0], [6.0, 363.0], [7.0, 271.0], [8.0, 309.0], [9.0, 351.83333333333326], [10.0, 99.66666666666664], [11.0, 123.78260869565217], [12.0, 100.78260869565217], [13.0, 192.4], [14.0, 291.99999999999994], [15.0, 275.58823529411757], [16.0, 133.84615384615387], [17.0, 211.35294117647058], [18.0, 254.55555555555554], [19.0, 366.0], [20.0, 397.375], [21.0, 501.5], [22.0, 343.8888888888889], [23.0, 327.40000000000003], [24.0, 371.5], [25.0, 488.90909090909093], [26.0, 413.1538461538462], [27.0, 439.4285714285714], [28.0, 563.7500000000001], [29.0, 257.03571428571433], [30.0, 234.46428571428572], [31.0, 220.1379310344828], [32.0, 243.82142857142858], [33.0, 266.15384615384613], [34.0, 396.72727272727275], [35.0, 476.7142857142857], [36.0, 352.9166666666667], [37.0, 320.40740740740745], [38.0, 290.64], [39.0, 304.85714285714295], [40.0, 414.5], [41.0, 506.84999999999997], [42.0, 458.4], [43.0, 361.00000000000006], [44.0, 338.5357142857143], [45.0, 341.82608695652175], [46.0, 374.0], [47.0, 538.8571428571429], [48.0, 672.25], [49.0, 740.0833333333333], [50.0, 542.596477418085], [1.0, 402.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.61810336913606, 528.0390158817589]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2397.5, "minX": 1.79685192E12, "maxY": 742302.6, "series": [{"data": [[1.79685204E12, 632162.5833333334], [1.79685192E12, 112182.88333333333], [1.79685198E12, 742302.6]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685204E12, 13510.0], [1.79685192E12, 2397.5], [1.79685198E12, 15863.75]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685204E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 406.34184914841813, "minX": 1.79685192E12, "maxY": 551.3557639271927, "series": [{"data": [[1.79685204E12, 522.2564766839381], [1.79685192E12, 406.34184914841813], [1.79685198E12, 551.3557639271927]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685204E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 406.2810218978105, "minX": 1.79685192E12, "maxY": 551.3224857510558, "series": [{"data": [[1.79685204E12, 522.2439550949916], [1.79685192E12, 406.2810218978105], [1.79685198E12, 551.3224857510558]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685204E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.0, "minX": 1.79685192E12, "maxY": 18.834549878345474, "series": [{"data": [[1.79685204E12, 0.0], [1.79685192E12, 18.834549878345474], [1.79685198E12, 2.5705092847949946]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685204E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 42.0, "minX": 1.79685192E12, "maxY": 2316.0, "series": [{"data": [[1.79685204E12, 1084.0], [1.79685192E12, 2316.0], [1.79685198E12, 1101.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685204E12, 735.0], [1.79685192E12, 835.4000000000001], [1.79685198E12, 798.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685204E12, 997.0], [1.79685192E12, 1037.8699999999994], [1.79685198E12, 1009.0]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685204E12, 853.0], [1.79685192E12, 929.0999999999995], [1.79685198E12, 882.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685204E12, 310.0], [1.79685192E12, 42.0], [1.79685198E12, 313.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685204E12, 482.0], [1.79685192E12, 332.0], [1.79685198E12, 535.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685204E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 166.5, "minX": 42.0, "maxY": 1058.0, "series": [{"data": [[42.0, 369.0], [47.0, 742.0], [48.0, 1058.0], [51.0, 768.5], [53.0, 829.0], [55.0, 893.0], [54.0, 925.5], [56.0, 166.5], [57.0, 814.0], [58.0, 812.5], [59.0, 721.0], [60.0, 808.5], [62.0, 760.5], [65.0, 910.0], [67.0, 712.0], [66.0, 775.5], [64.0, 559.5], [68.0, 690.0], [69.0, 776.0], [71.0, 691.5], [70.0, 685.5], [75.0, 444.0], [74.0, 584.5], [72.0, 960.5], [78.0, 670.0], [77.0, 781.0], [83.0, 555.0], [80.0, 687.5], [84.0, 443.5], [85.0, 616.0], [86.0, 603.0], [87.0, 606.0], [91.0, 533.0], [95.0, 434.5], [92.0, 529.0], [93.0, 408.0], [94.0, 447.0], [98.0, 462.0], [97.0, 343.5], [96.0, 522.0], [99.0, 461.0], [102.0, 469.0], [103.0, 475.5], [101.0, 492.0], [100.0, 518.5], [106.0, 446.5], [104.0, 500.5], [105.0, 405.0], [107.0, 469.5], [111.0, 422.0], [108.0, 498.0], [110.0, 400.5], [109.0, 465.0], [112.0, 413.5], [114.0, 383.5], [113.0, 428.0], [116.0, 443.0], [118.0, 408.5], [121.0, 338.0], [120.0, 425.0], [122.0, 386.0], [129.0, 389.0], [128.0, 404.0], [132.0, 399.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 132.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 166.5, "minX": 42.0, "maxY": 1058.0, "series": [{"data": [[42.0, 369.0], [47.0, 742.0], [48.0, 1058.0], [51.0, 768.5], [53.0, 829.0], [55.0, 893.0], [54.0, 925.5], [56.0, 166.5], [57.0, 813.5], [58.0, 812.5], [59.0, 721.0], [60.0, 808.5], [62.0, 760.5], [65.0, 910.0], [67.0, 712.0], [66.0, 775.5], [64.0, 559.5], [68.0, 690.0], [69.0, 776.0], [71.0, 691.5], [70.0, 685.5], [75.0, 444.0], [74.0, 584.5], [72.0, 960.5], [78.0, 670.0], [77.0, 781.0], [83.0, 555.0], [80.0, 687.5], [84.0, 443.5], [85.0, 616.0], [86.0, 603.0], [87.0, 606.0], [91.0, 533.0], [95.0, 434.5], [92.0, 529.0], [93.0, 408.0], [94.0, 447.0], [98.0, 462.0], [97.0, 343.5], [96.0, 522.0], [99.0, 461.0], [102.0, 469.0], [103.0, 475.0], [101.0, 492.0], [100.0, 518.0], [106.0, 446.0], [104.0, 500.5], [105.0, 405.0], [107.0, 469.5], [111.0, 422.0], [108.0, 498.0], [110.0, 400.5], [109.0, 465.0], [112.0, 413.5], [114.0, 383.5], [113.0, 428.0], [116.0, 443.0], [118.0, 408.5], [121.0, 338.0], [120.0, 425.0], [122.0, 386.0], [129.0, 389.0], [128.0, 404.0], [132.0, 399.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 132.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 14.533333333333333, "minX": 1.79685192E12, "maxY": 90.65, "series": [{"data": [[1.79685204E12, 76.36666666666666], [1.79685192E12, 14.533333333333333], [1.79685198E12, 90.65]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685204E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 13.7, "minX": 1.79685192E12, "maxY": 90.65, "series": [{"data": [[1.79685204E12, 77.2], [1.79685192E12, 13.7], [1.79685198E12, 90.65]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685204E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 13.7, "minX": 1.79685192E12, "maxY": 90.65, "series": [{"data": [[1.79685204E12, 77.2], [1.79685192E12, 13.7], [1.79685198E12, 90.65]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685204E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 13.7, "minX": 1.79685192E12, "maxY": 90.65, "series": [{"data": [[1.79685204E12, 77.2], [1.79685192E12, 13.7], [1.79685198E12, 90.65]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685204E12, "title": "Total Transactions Per Second"}},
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

