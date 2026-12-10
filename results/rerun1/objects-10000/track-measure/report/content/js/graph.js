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
        data: {"result": {"minY": 24.0, "minX": 0.0, "maxY": 1297.0, "series": [{"data": [[0.0, 24.0], [0.1, 42.0], [0.2, 49.0], [0.3, 58.0], [0.4, 67.0], [0.5, 74.0], [0.6, 78.0], [0.7, 87.0], [0.8, 95.0], [0.9, 104.0], [1.0, 112.0], [1.1, 124.0], [1.2, 129.0], [1.3, 140.0], [1.4, 144.0], [1.5, 151.0], [1.6, 157.0], [1.7, 165.0], [1.8, 171.0], [1.9, 177.0], [2.0, 184.0], [2.1, 194.0], [2.2, 201.0], [2.3, 214.0], [2.4, 219.0], [2.5, 226.0], [2.6, 237.0], [2.7, 260.0], [2.8, 266.0], [2.9, 273.0], [3.0, 279.0], [3.1, 289.0], [3.2, 294.0], [3.3, 298.0], [3.4, 303.0], [3.5, 306.0], [3.6, 308.0], [3.7, 309.0], [3.8, 311.0], [3.9, 313.0], [4.0, 314.0], [4.1, 315.0], [4.2, 316.0], [4.3, 317.0], [4.4, 318.0], [4.5, 318.0], [4.6, 319.0], [4.7, 320.0], [4.8, 321.0], [4.9, 322.0], [5.0, 322.0], [5.1, 323.0], [5.2, 323.0], [5.3, 324.0], [5.4, 325.0], [5.5, 325.0], [5.6, 326.0], [5.7, 326.0], [5.8, 327.0], [5.9, 328.0], [6.0, 328.0], [6.1, 330.0], [6.2, 331.0], [6.3, 332.0], [6.4, 334.0], [6.5, 334.0], [6.6, 335.0], [6.7, 336.0], [6.8, 336.0], [6.9, 337.0], [7.0, 338.0], [7.1, 338.0], [7.2, 339.0], [7.3, 340.0], [7.4, 341.0], [7.5, 341.0], [7.6, 342.0], [7.7, 342.0], [7.8, 343.0], [7.9, 343.0], [8.0, 343.0], [8.1, 344.0], [8.2, 344.0], [8.3, 344.0], [8.4, 345.0], [8.5, 345.0], [8.6, 346.0], [8.7, 346.0], [8.8, 346.0], [8.9, 346.0], [9.0, 347.0], [9.1, 347.0], [9.2, 347.0], [9.3, 348.0], [9.4, 348.0], [9.5, 348.0], [9.6, 348.0], [9.7, 349.0], [9.8, 349.0], [9.9, 349.0], [10.0, 349.0], [10.1, 350.0], [10.2, 350.0], [10.3, 350.0], [10.4, 350.0], [10.5, 351.0], [10.6, 351.0], [10.7, 351.0], [10.8, 351.0], [10.9, 351.0], [11.0, 352.0], [11.1, 352.0], [11.2, 352.0], [11.3, 352.0], [11.4, 353.0], [11.5, 353.0], [11.6, 353.0], [11.7, 354.0], [11.8, 354.0], [11.9, 354.0], [12.0, 354.0], [12.1, 354.0], [12.2, 355.0], [12.3, 355.0], [12.4, 355.0], [12.5, 355.0], [12.6, 356.0], [12.7, 356.0], [12.8, 356.0], [12.9, 356.0], [13.0, 357.0], [13.1, 357.0], [13.2, 357.0], [13.3, 357.0], [13.4, 358.0], [13.5, 358.0], [13.6, 358.0], [13.7, 358.0], [13.8, 359.0], [13.9, 359.0], [14.0, 359.0], [14.1, 359.0], [14.2, 360.0], [14.3, 360.0], [14.4, 360.0], [14.5, 360.0], [14.6, 360.0], [14.7, 361.0], [14.8, 361.0], [14.9, 361.0], [15.0, 361.0], [15.1, 362.0], [15.2, 362.0], [15.3, 362.0], [15.4, 363.0], [15.5, 363.0], [15.6, 363.0], [15.7, 363.0], [15.8, 363.0], [15.9, 364.0], [16.0, 364.0], [16.1, 364.0], [16.2, 364.0], [16.3, 365.0], [16.4, 365.0], [16.5, 365.0], [16.6, 365.0], [16.7, 366.0], [16.8, 366.0], [16.9, 366.0], [17.0, 366.0], [17.1, 367.0], [17.2, 367.0], [17.3, 367.0], [17.4, 367.0], [17.5, 368.0], [17.6, 368.0], [17.7, 368.0], [17.8, 368.0], [17.9, 368.0], [18.0, 369.0], [18.1, 369.0], [18.2, 369.0], [18.3, 369.0], [18.4, 370.0], [18.5, 370.0], [18.6, 370.0], [18.7, 370.0], [18.8, 370.0], [18.9, 371.0], [19.0, 371.0], [19.1, 371.0], [19.2, 372.0], [19.3, 372.0], [19.4, 372.0], [19.5, 373.0], [19.6, 373.0], [19.7, 373.0], [19.8, 374.0], [19.9, 374.0], [20.0, 374.0], [20.1, 374.0], [20.2, 374.0], [20.3, 374.0], [20.4, 375.0], [20.5, 375.0], [20.6, 375.0], [20.7, 376.0], [20.8, 376.0], [20.9, 376.0], [21.0, 376.0], [21.1, 377.0], [21.2, 377.0], [21.3, 377.0], [21.4, 377.0], [21.5, 378.0], [21.6, 378.0], [21.7, 378.0], [21.8, 378.0], [21.9, 379.0], [22.0, 379.0], [22.1, 379.0], [22.2, 379.0], [22.3, 379.0], [22.4, 380.0], [22.5, 380.0], [22.6, 380.0], [22.7, 381.0], [22.8, 381.0], [22.9, 381.0], [23.0, 381.0], [23.1, 381.0], [23.2, 382.0], [23.3, 382.0], [23.4, 382.0], [23.5, 383.0], [23.6, 383.0], [23.7, 383.0], [23.8, 383.0], [23.9, 383.0], [24.0, 384.0], [24.1, 384.0], [24.2, 384.0], [24.3, 384.0], [24.4, 385.0], [24.5, 385.0], [24.6, 385.0], [24.7, 385.0], [24.8, 385.0], [24.9, 386.0], [25.0, 386.0], [25.1, 386.0], [25.2, 386.0], [25.3, 387.0], [25.4, 387.0], [25.5, 387.0], [25.6, 387.0], [25.7, 388.0], [25.8, 388.0], [25.9, 388.0], [26.0, 388.0], [26.1, 388.0], [26.2, 388.0], [26.3, 389.0], [26.4, 389.0], [26.5, 389.0], [26.6, 389.0], [26.7, 389.0], [26.8, 390.0], [26.9, 390.0], [27.0, 390.0], [27.1, 390.0], [27.2, 391.0], [27.3, 391.0], [27.4, 391.0], [27.5, 391.0], [27.6, 392.0], [27.7, 392.0], [27.8, 392.0], [27.9, 392.0], [28.0, 392.0], [28.1, 393.0], [28.2, 393.0], [28.3, 393.0], [28.4, 393.0], [28.5, 393.0], [28.6, 393.0], [28.7, 394.0], [28.8, 394.0], [28.9, 394.0], [29.0, 394.0], [29.1, 394.0], [29.2, 395.0], [29.3, 395.0], [29.4, 395.0], [29.5, 396.0], [29.6, 396.0], [29.7, 396.0], [29.8, 396.0], [29.9, 397.0], [30.0, 397.0], [30.1, 397.0], [30.2, 398.0], [30.3, 398.0], [30.4, 398.0], [30.5, 399.0], [30.6, 399.0], [30.7, 399.0], [30.8, 399.0], [30.9, 400.0], [31.0, 400.0], [31.1, 400.0], [31.2, 401.0], [31.3, 401.0], [31.4, 401.0], [31.5, 402.0], [31.6, 402.0], [31.7, 402.0], [31.8, 402.0], [31.9, 403.0], [32.0, 403.0], [32.1, 403.0], [32.2, 404.0], [32.3, 404.0], [32.4, 404.0], [32.5, 404.0], [32.6, 405.0], [32.7, 405.0], [32.8, 406.0], [32.9, 406.0], [33.0, 406.0], [33.1, 406.0], [33.2, 407.0], [33.3, 407.0], [33.4, 407.0], [33.5, 407.0], [33.6, 408.0], [33.7, 408.0], [33.8, 409.0], [33.9, 409.0], [34.0, 409.0], [34.1, 410.0], [34.2, 410.0], [34.3, 410.0], [34.4, 411.0], [34.5, 411.0], [34.6, 411.0], [34.7, 412.0], [34.8, 412.0], [34.9, 412.0], [35.0, 412.0], [35.1, 413.0], [35.2, 413.0], [35.3, 413.0], [35.4, 414.0], [35.5, 414.0], [35.6, 414.0], [35.7, 415.0], [35.8, 415.0], [35.9, 415.0], [36.0, 416.0], [36.1, 416.0], [36.2, 416.0], [36.3, 416.0], [36.4, 417.0], [36.5, 417.0], [36.6, 417.0], [36.7, 418.0], [36.8, 418.0], [36.9, 418.0], [37.0, 418.0], [37.1, 419.0], [37.2, 419.0], [37.3, 419.0], [37.4, 420.0], [37.5, 420.0], [37.6, 421.0], [37.7, 421.0], [37.8, 421.0], [37.9, 422.0], [38.0, 422.0], [38.1, 422.0], [38.2, 423.0], [38.3, 423.0], [38.4, 423.0], [38.5, 424.0], [38.6, 424.0], [38.7, 424.0], [38.8, 425.0], [38.9, 426.0], [39.0, 426.0], [39.1, 426.0], [39.2, 427.0], [39.3, 427.0], [39.4, 428.0], [39.5, 428.0], [39.6, 429.0], [39.7, 429.0], [39.8, 429.0], [39.9, 430.0], [40.0, 430.0], [40.1, 431.0], [40.2, 431.0], [40.3, 431.0], [40.4, 432.0], [40.5, 433.0], [40.6, 433.0], [40.7, 434.0], [40.8, 434.0], [40.9, 434.0], [41.0, 435.0], [41.1, 435.0], [41.2, 436.0], [41.3, 436.0], [41.4, 437.0], [41.5, 437.0], [41.6, 438.0], [41.7, 438.0], [41.8, 439.0], [41.9, 439.0], [42.0, 439.0], [42.1, 440.0], [42.2, 440.0], [42.3, 440.0], [42.4, 441.0], [42.5, 441.0], [42.6, 442.0], [42.7, 442.0], [42.8, 443.0], [42.9, 443.0], [43.0, 443.0], [43.1, 444.0], [43.2, 444.0], [43.3, 445.0], [43.4, 445.0], [43.5, 446.0], [43.6, 446.0], [43.7, 447.0], [43.8, 447.0], [43.9, 448.0], [44.0, 448.0], [44.1, 448.0], [44.2, 449.0], [44.3, 449.0], [44.4, 450.0], [44.5, 450.0], [44.6, 450.0], [44.7, 451.0], [44.8, 451.0], [44.9, 451.0], [45.0, 452.0], [45.1, 452.0], [45.2, 453.0], [45.3, 453.0], [45.4, 453.0], [45.5, 454.0], [45.6, 454.0], [45.7, 455.0], [45.8, 455.0], [45.9, 455.0], [46.0, 456.0], [46.1, 456.0], [46.2, 457.0], [46.3, 457.0], [46.4, 458.0], [46.5, 458.0], [46.6, 459.0], [46.7, 459.0], [46.8, 460.0], [46.9, 460.0], [47.0, 461.0], [47.1, 461.0], [47.2, 462.0], [47.3, 462.0], [47.4, 463.0], [47.5, 463.0], [47.6, 464.0], [47.7, 464.0], [47.8, 465.0], [47.9, 465.0], [48.0, 466.0], [48.1, 467.0], [48.2, 467.0], [48.3, 468.0], [48.4, 468.0], [48.5, 468.0], [48.6, 469.0], [48.7, 469.0], [48.8, 470.0], [48.9, 471.0], [49.0, 472.0], [49.1, 472.0], [49.2, 473.0], [49.3, 473.0], [49.4, 474.0], [49.5, 474.0], [49.6, 475.0], [49.7, 476.0], [49.8, 476.0], [49.9, 477.0], [50.0, 478.0], [50.1, 478.0], [50.2, 479.0], [50.3, 480.0], [50.4, 480.0], [50.5, 481.0], [50.6, 481.0], [50.7, 482.0], [50.8, 482.0], [50.9, 483.0], [51.0, 483.0], [51.1, 483.0], [51.2, 484.0], [51.3, 484.0], [51.4, 485.0], [51.5, 486.0], [51.6, 486.0], [51.7, 487.0], [51.8, 487.0], [51.9, 488.0], [52.0, 489.0], [52.1, 489.0], [52.2, 490.0], [52.3, 491.0], [52.4, 491.0], [52.5, 492.0], [52.6, 493.0], [52.7, 493.0], [52.8, 494.0], [52.9, 494.0], [53.0, 494.0], [53.1, 495.0], [53.2, 495.0], [53.3, 496.0], [53.4, 496.0], [53.5, 497.0], [53.6, 497.0], [53.7, 498.0], [53.8, 498.0], [53.9, 499.0], [54.0, 499.0], [54.1, 500.0], [54.2, 500.0], [54.3, 501.0], [54.4, 501.0], [54.5, 502.0], [54.6, 502.0], [54.7, 503.0], [54.8, 503.0], [54.9, 503.0], [55.0, 504.0], [55.1, 504.0], [55.2, 505.0], [55.3, 505.0], [55.4, 506.0], [55.5, 506.0], [55.6, 507.0], [55.7, 507.0], [55.8, 508.0], [55.9, 508.0], [56.0, 509.0], [56.1, 509.0], [56.2, 510.0], [56.3, 510.0], [56.4, 511.0], [56.5, 511.0], [56.6, 512.0], [56.7, 512.0], [56.8, 513.0], [56.9, 513.0], [57.0, 514.0], [57.1, 514.0], [57.2, 515.0], [57.3, 515.0], [57.4, 516.0], [57.5, 516.0], [57.6, 516.0], [57.7, 517.0], [57.8, 518.0], [57.9, 518.0], [58.0, 518.0], [58.1, 519.0], [58.2, 520.0], [58.3, 520.0], [58.4, 521.0], [58.5, 521.0], [58.6, 522.0], [58.7, 522.0], [58.8, 523.0], [58.9, 523.0], [59.0, 523.0], [59.1, 524.0], [59.2, 524.0], [59.3, 524.0], [59.4, 525.0], [59.5, 525.0], [59.6, 526.0], [59.7, 526.0], [59.8, 527.0], [59.9, 527.0], [60.0, 527.0], [60.1, 528.0], [60.2, 528.0], [60.3, 529.0], [60.4, 529.0], [60.5, 530.0], [60.6, 530.0], [60.7, 531.0], [60.8, 531.0], [60.9, 531.0], [61.0, 532.0], [61.1, 532.0], [61.2, 533.0], [61.3, 533.0], [61.4, 533.0], [61.5, 534.0], [61.6, 534.0], [61.7, 534.0], [61.8, 535.0], [61.9, 535.0], [62.0, 535.0], [62.1, 536.0], [62.2, 537.0], [62.3, 537.0], [62.4, 538.0], [62.5, 539.0], [62.6, 539.0], [62.7, 539.0], [62.8, 540.0], [62.9, 540.0], [63.0, 541.0], [63.1, 541.0], [63.2, 542.0], [63.3, 543.0], [63.4, 543.0], [63.5, 544.0], [63.6, 544.0], [63.7, 545.0], [63.8, 545.0], [63.9, 546.0], [64.0, 546.0], [64.1, 546.0], [64.2, 547.0], [64.3, 547.0], [64.4, 548.0], [64.5, 548.0], [64.6, 548.0], [64.7, 549.0], [64.8, 549.0], [64.9, 550.0], [65.0, 550.0], [65.1, 550.0], [65.2, 551.0], [65.3, 551.0], [65.4, 552.0], [65.5, 552.0], [65.6, 552.0], [65.7, 553.0], [65.8, 553.0], [65.9, 554.0], [66.0, 554.0], [66.1, 555.0], [66.2, 555.0], [66.3, 555.0], [66.4, 556.0], [66.5, 556.0], [66.6, 557.0], [66.7, 557.0], [66.8, 557.0], [66.9, 558.0], [67.0, 558.0], [67.1, 559.0], [67.2, 559.0], [67.3, 559.0], [67.4, 560.0], [67.5, 560.0], [67.6, 561.0], [67.7, 561.0], [67.8, 562.0], [67.9, 562.0], [68.0, 563.0], [68.1, 564.0], [68.2, 564.0], [68.3, 565.0], [68.4, 565.0], [68.5, 566.0], [68.6, 566.0], [68.7, 567.0], [68.8, 567.0], [68.9, 568.0], [69.0, 568.0], [69.1, 569.0], [69.2, 569.0], [69.3, 570.0], [69.4, 570.0], [69.5, 570.0], [69.6, 571.0], [69.7, 571.0], [69.8, 572.0], [69.9, 572.0], [70.0, 573.0], [70.1, 574.0], [70.2, 574.0], [70.3, 575.0], [70.4, 576.0], [70.5, 576.0], [70.6, 577.0], [70.7, 577.0], [70.8, 578.0], [70.9, 578.0], [71.0, 579.0], [71.1, 579.0], [71.2, 580.0], [71.3, 580.0], [71.4, 581.0], [71.5, 581.0], [71.6, 582.0], [71.7, 582.0], [71.8, 583.0], [71.9, 583.0], [72.0, 584.0], [72.1, 585.0], [72.2, 585.0], [72.3, 586.0], [72.4, 586.0], [72.5, 587.0], [72.6, 588.0], [72.7, 588.0], [72.8, 589.0], [72.9, 589.0], [73.0, 590.0], [73.1, 590.0], [73.2, 591.0], [73.3, 591.0], [73.4, 592.0], [73.5, 592.0], [73.6, 593.0], [73.7, 593.0], [73.8, 593.0], [73.9, 594.0], [74.0, 594.0], [74.1, 595.0], [74.2, 595.0], [74.3, 596.0], [74.4, 596.0], [74.5, 596.0], [74.6, 597.0], [74.7, 597.0], [74.8, 597.0], [74.9, 598.0], [75.0, 598.0], [75.1, 599.0], [75.2, 599.0], [75.3, 599.0], [75.4, 600.0], [75.5, 600.0], [75.6, 600.0], [75.7, 600.0], [75.8, 601.0], [75.9, 601.0], [76.0, 601.0], [76.1, 602.0], [76.2, 602.0], [76.3, 602.0], [76.4, 603.0], [76.5, 603.0], [76.6, 604.0], [76.7, 604.0], [76.8, 605.0], [76.9, 605.0], [77.0, 606.0], [77.1, 606.0], [77.2, 607.0], [77.3, 607.0], [77.4, 608.0], [77.5, 608.0], [77.6, 608.0], [77.7, 609.0], [77.8, 609.0], [77.9, 609.0], [78.0, 610.0], [78.1, 610.0], [78.2, 611.0], [78.3, 611.0], [78.4, 611.0], [78.5, 612.0], [78.6, 612.0], [78.7, 613.0], [78.8, 614.0], [78.9, 614.0], [79.0, 615.0], [79.1, 615.0], [79.2, 616.0], [79.3, 616.0], [79.4, 616.0], [79.5, 617.0], [79.6, 618.0], [79.7, 618.0], [79.8, 619.0], [79.9, 619.0], [80.0, 620.0], [80.1, 620.0], [80.2, 621.0], [80.3, 621.0], [80.4, 622.0], [80.5, 623.0], [80.6, 623.0], [80.7, 624.0], [80.8, 625.0], [80.9, 625.0], [81.0, 626.0], [81.1, 626.0], [81.2, 627.0], [81.3, 628.0], [81.4, 629.0], [81.5, 630.0], [81.6, 631.0], [81.7, 631.0], [81.8, 632.0], [81.9, 633.0], [82.0, 634.0], [82.1, 635.0], [82.2, 636.0], [82.3, 637.0], [82.4, 638.0], [82.5, 639.0], [82.6, 640.0], [82.7, 640.0], [82.8, 641.0], [82.9, 642.0], [83.0, 643.0], [83.1, 643.0], [83.2, 644.0], [83.3, 645.0], [83.4, 645.0], [83.5, 646.0], [83.6, 647.0], [83.7, 648.0], [83.8, 648.0], [83.9, 650.0], [84.0, 650.0], [84.1, 651.0], [84.2, 652.0], [84.3, 653.0], [84.4, 654.0], [84.5, 654.0], [84.6, 656.0], [84.7, 657.0], [84.8, 658.0], [84.9, 659.0], [85.0, 660.0], [85.1, 661.0], [85.2, 663.0], [85.3, 663.0], [85.4, 664.0], [85.5, 665.0], [85.6, 667.0], [85.7, 668.0], [85.8, 669.0], [85.9, 670.0], [86.0, 671.0], [86.1, 671.0], [86.2, 672.0], [86.3, 673.0], [86.4, 674.0], [86.5, 675.0], [86.6, 675.0], [86.7, 676.0], [86.8, 677.0], [86.9, 678.0], [87.0, 679.0], [87.1, 679.0], [87.2, 680.0], [87.3, 681.0], [87.4, 683.0], [87.5, 684.0], [87.6, 685.0], [87.7, 686.0], [87.8, 687.0], [87.9, 688.0], [88.0, 688.0], [88.1, 689.0], [88.2, 690.0], [88.3, 691.0], [88.4, 692.0], [88.5, 694.0], [88.6, 695.0], [88.7, 696.0], [88.8, 697.0], [88.9, 699.0], [89.0, 700.0], [89.1, 700.0], [89.2, 701.0], [89.3, 703.0], [89.4, 704.0], [89.5, 704.0], [89.6, 706.0], [89.7, 708.0], [89.8, 709.0], [89.9, 709.0], [90.0, 711.0], [90.1, 712.0], [90.2, 713.0], [90.3, 715.0], [90.4, 716.0], [90.5, 719.0], [90.6, 720.0], [90.7, 721.0], [90.8, 723.0], [90.9, 723.0], [91.0, 725.0], [91.1, 726.0], [91.2, 728.0], [91.3, 729.0], [91.4, 731.0], [91.5, 733.0], [91.6, 735.0], [91.7, 737.0], [91.8, 739.0], [91.9, 740.0], [92.0, 741.0], [92.1, 743.0], [92.2, 744.0], [92.3, 747.0], [92.4, 749.0], [92.5, 750.0], [92.6, 751.0], [92.7, 753.0], [92.8, 754.0], [92.9, 755.0], [93.0, 757.0], [93.1, 761.0], [93.2, 762.0], [93.3, 765.0], [93.4, 766.0], [93.5, 768.0], [93.6, 769.0], [93.7, 771.0], [93.8, 772.0], [93.9, 774.0], [94.0, 776.0], [94.1, 778.0], [94.2, 781.0], [94.3, 782.0], [94.4, 784.0], [94.5, 788.0], [94.6, 790.0], [94.7, 793.0], [94.8, 795.0], [94.9, 800.0], [95.0, 802.0], [95.1, 804.0], [95.2, 806.0], [95.3, 808.0], [95.4, 811.0], [95.5, 813.0], [95.6, 815.0], [95.7, 820.0], [95.8, 824.0], [95.9, 827.0], [96.0, 829.0], [96.1, 831.0], [96.2, 834.0], [96.3, 837.0], [96.4, 838.0], [96.5, 841.0], [96.6, 843.0], [96.7, 845.0], [96.8, 848.0], [96.9, 850.0], [97.0, 852.0], [97.1, 853.0], [97.2, 855.0], [97.3, 856.0], [97.4, 858.0], [97.5, 859.0], [97.6, 861.0], [97.7, 863.0], [97.8, 865.0], [97.9, 866.0], [98.0, 868.0], [98.1, 870.0], [98.2, 873.0], [98.3, 875.0], [98.4, 878.0], [98.5, 881.0], [98.6, 883.0], [98.7, 885.0], [98.8, 887.0], [98.9, 889.0], [99.0, 891.0], [99.1, 894.0], [99.2, 895.0], [99.3, 898.0], [99.4, 902.0], [99.5, 904.0], [99.6, 909.0], [99.7, 918.0], [99.8, 922.0], [99.9, 934.0], [100.0, 1297.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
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
        data: {"result": {"minY": 2.0, "minX": 0.0, "maxY": 3157.0, "series": [{"data": [[0.0, 96.0], [600.0, 1563.0], [700.0, 678.0], [200.0, 131.0], [800.0, 511.0], [900.0, 67.0], [1000.0, 3.0], [1100.0, 2.0], [300.0, 3157.0], [1200.0, 3.0], [400.0, 2669.0], [100.0, 154.0], [500.0, 2452.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1200.0, "title": "Response Time Distribution"}},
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
        data: {"result": {"minY": 5254.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 6232.0, "series": [{"data": [[0.0, 6232.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 5254.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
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
        data: {"result": {"minY": 28.613577023498674, "minX": 1.796853E12, "maxY": 49.99902248289349, "series": [{"data": [[1.796853E12, 28.613577023498674], [1.79685312E12, 49.73264949803579], [1.79685306E12, 49.99902248289349]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685312E12, "title": "Active Threads Over Time"}},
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
        data: {"result": {"minY": 69.22222222222221, "minX": 1.0, "maxY": 610.6086956521739, "series": [{"data": [[2.0, 478.0], [3.0, 484.0], [4.0, 482.0], [5.0, 527.0], [6.0, 529.0], [7.0, 416.75000000000006], [8.0, 69.22222222222221], [9.0, 81.08695652173914], [10.0, 99.43333333333332], [11.0, 172.0], [12.0, 228.0666666666667], [13.0, 169.99999999999997], [14.0, 182.95000000000005], [15.0, 117.55555555555559], [16.0, 135.4090909090909], [17.0, 162.64285714285717], [18.0, 346.8], [19.0, 408.0833333333334], [20.0, 254.27272727272728], [21.0, 179.88000000000002], [22.0, 215.5769230769231], [23.0, 199.79999999999998], [24.0, 328.71428571428567], [25.0, 442.7894736842105], [26.0, 235.4545454545454], [27.0, 262.9583333333333], [28.0, 214.66666666666666], [29.0, 319.0476190476191], [30.0, 356.27272727272725], [31.0, 392.6363636363636], [32.0, 469.00000000000006], [33.0, 312.4545454545455], [34.0, 312.33333333333337], [35.0, 323.45], [36.0, 341.04347826086956], [37.0, 360.3333333333333], [38.0, 510.5625], [39.0, 456.6153846153846], [40.0, 320.3571428571429], [41.0, 326.45454545454544], [42.0, 365.27272727272725], [43.0, 403.12499999999994], [44.0, 514.1111111111112], [45.0, 600.7058823529411], [46.0, 610.6086956521739], [47.0, 453.22727272727275], [48.0, 424.7692307692308], [49.0, 402.0454545454546], [50.0, 515.8995780590724], [1.0, 476.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.46656799582104, 500.89221661152703]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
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
        data : {"result": {"minY": 2234.1666666666665, "minX": 1.796853E12, "maxY": 837706.0166666667, "series": [{"data": [[1.796853E12, 104541.25], [1.79685312E12, 625345.6166666667], [1.79685306E12, 837706.0166666667]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.796853E12, 2234.1666666666665], [1.79685312E12, 13364.166666666666], [1.79685306E12, 17902.5]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685312E12, "title": "Bytes Throughput Over Time"}},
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
        data: {"result": {"minY": 297.6135770234988, "minX": 1.796853E12, "maxY": 552.8926233085975, "series": [{"data": [[1.796853E12, 297.6135770234988], [1.79685312E12, 552.8926233085975], [1.79685306E12, 487.44248941023227]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685312E12, "title": "Response Time Over Time"}},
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
        data: {"result": {"minY": 297.5613577023499, "minX": 1.796853E12, "maxY": 552.8825840244426, "series": [{"data": [[1.796853E12, 297.5613577023499], [1.79685312E12, 552.8825840244426], [1.79685306E12, 487.4188660801575]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685312E12, "title": "Latencies Over Time"}},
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
        data: {"result": {"minY": 0.30052378873854274, "minX": 1.796853E12, "maxY": 15.738903394255848, "series": [{"data": [[1.796853E12, 15.738903394255848], [1.79685312E12, 0.30052378873854274], [1.79685306E12, 2.3312153796024746]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685312E12, "title": "Connect Time Over Time"}},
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
        data: {"result": {"minY": 24.0, "minX": 1.796853E12, "maxY": 1297.0, "series": [{"data": [[1.796853E12, 1297.0], [1.79685312E12, 1036.0], [1.79685306E12, 1254.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.796853E12, 497.30000000000007], [1.79685312E12, 776.0], [1.79685306E12, 674.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.796853E12, 689.9800000000002], [1.79685312E12, 902.0], [1.79685306E12, 878.2199999999993]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.796853E12, 598.9499999999999], [1.79685312E12, 849.0], [1.79685306E12, 740.0]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.796853E12, 24.0], [1.79685312E12, 321.0], [1.79685306E12, 304.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.796853E12, 300.0], [1.79685312E12, 523.0], [1.79685306E12, 449.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685312E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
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
    data: {"result": {"minY": 61.0, "minX": 38.0, "maxY": 881.0, "series": [{"data": [[38.0, 61.0], [58.0, 831.0], [61.0, 700.0], [60.0, 881.0], [63.0, 685.5], [62.0, 844.0], [64.0, 768.0], [67.0, 796.0], [69.0, 731.0], [68.0, 721.0], [71.0, 692.0], [72.0, 720.0], [75.0, 448.0], [74.0, 662.5], [73.0, 593.0], [78.0, 529.0], [76.0, 474.5], [77.0, 616.0], [83.0, 522.0], [80.0, 496.0], [81.0, 654.0], [84.0, 475.5], [86.0, 600.5], [88.0, 443.0], [90.0, 339.0], [91.0, 580.0], [94.0, 428.5], [95.0, 514.0], [93.0, 439.0], [92.0, 692.0], [97.0, 500.0], [99.0, 506.0], [98.0, 435.0], [96.0, 519.0], [101.0, 414.0], [100.0, 481.5], [103.0, 467.0], [104.0, 363.5], [107.0, 473.0], [106.0, 456.0], [105.0, 405.0], [109.0, 406.0], [110.0, 457.0], [108.0, 494.0], [111.0, 428.0], [114.0, 480.0], [115.0, 393.0], [112.0, 441.0], [113.0, 482.0], [116.0, 405.5], [119.0, 405.0], [117.0, 415.0], [118.0, 394.0], [120.0, 455.5], [123.0, 410.5], [122.0, 378.0], [125.0, 393.0], [124.0, 364.5], [129.0, 387.0], [131.0, 365.0], [128.0, 351.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 131.0, "title": "Response Time Vs Request"}},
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
    data: {"result": {"minY": 61.0, "minX": 38.0, "maxY": 881.0, "series": [{"data": [[38.0, 61.0], [58.0, 831.0], [61.0, 700.0], [60.0, 881.0], [63.0, 685.0], [62.0, 844.0], [64.0, 768.0], [67.0, 796.0], [69.0, 731.0], [68.0, 721.0], [71.0, 692.0], [72.0, 720.0], [75.0, 448.0], [74.0, 662.5], [73.0, 593.0], [78.0, 529.0], [76.0, 474.5], [77.0, 616.0], [83.0, 522.0], [80.0, 496.0], [81.0, 654.0], [84.0, 475.5], [86.0, 600.5], [88.0, 443.0], [90.0, 339.0], [91.0, 580.0], [94.0, 428.5], [95.0, 514.0], [93.0, 439.0], [92.0, 692.0], [97.0, 500.0], [99.0, 506.0], [98.0, 435.0], [96.0, 519.0], [101.0, 414.0], [100.0, 481.5], [103.0, 467.0], [104.0, 363.5], [107.0, 473.0], [106.0, 456.0], [105.0, 405.0], [109.0, 406.0], [110.0, 457.0], [108.0, 494.0], [111.0, 428.0], [114.0, 480.0], [115.0, 393.0], [112.0, 441.0], [113.0, 482.0], [116.0, 405.5], [119.0, 405.0], [117.0, 415.0], [118.0, 394.0], [120.0, 455.5], [123.0, 410.5], [122.0, 378.0], [125.0, 393.0], [124.0, 364.5], [129.0, 387.0], [131.0, 365.0], [128.0, 351.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 131.0, "title": "Latencies Vs Request"}},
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
        data: {"result": {"minY": 13.583333333333334, "minX": 1.796853E12, "maxY": 102.31666666666666, "series": [{"data": [[1.796853E12, 13.583333333333334], [1.79685312E12, 75.53333333333333], [1.79685306E12, 102.31666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685312E12, "title": "Hits Per Second"}},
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
        data: {"result": {"minY": 12.766666666666667, "minX": 1.796853E12, "maxY": 102.3, "series": [{"data": [[1.796853E12, 12.766666666666667], [1.79685312E12, 76.36666666666666], [1.79685306E12, 102.3]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685312E12, "title": "Codes Per Second"}},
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
        data: {"result": {"minY": 12.766666666666667, "minX": 1.796853E12, "maxY": 102.3, "series": [{"data": [[1.796853E12, 12.766666666666667], [1.79685312E12, 76.36666666666666], [1.79685306E12, 102.3]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685312E12, "title": "Transactions Per Second"}},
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
        data: {"result": {"minY": 12.766666666666667, "minX": 1.796853E12, "maxY": 102.3, "series": [{"data": [[1.796853E12, 12.766666666666667], [1.79685312E12, 76.36666666666666], [1.79685306E12, 102.3]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685312E12, "title": "Total Transactions Per Second"}},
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

